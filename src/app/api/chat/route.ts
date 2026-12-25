import { RateLimitError } from "groq-sdk";
import type { Stream } from "groq-sdk/core/streaming";
import type { ChatCompletionChunk } from "groq-sdk/resources/chat/completions";
import { profile } from "@/data/site";
import { MAX_QUESTION_LENGTH } from "@/lib/chat-limits";
import { GROQ_MODEL, getGroq } from "@/lib/groq";
import { createRateLimit } from "@/lib/rate-limit";
import { buildSystemPrompt } from "@/lib/resume/prompt";
import { searchResume } from "@/lib/resume/search";

export const maxDuration = 30;

/** Earlier messages sent back with each question, so follow-ups make sense. Few, to stay inside Groq's free limits. */
const MAX_HISTORY = 6;
/** Longer "assistant" messages were not written by this route, so they are cut. */
const MAX_ANSWER_LENGTH = 1500;
const CONTACT = `message ${profile.name.split(" ")[0]} on WhatsApp or email`;
const CUT_OFF = "\n\nSorry, the answer was cut off. Please ask again.";
/** Zero-width characters. The model sometimes gets stuck writing them, which shows as a blank or broken answer. */
const INVISIBLE = /[\u200B-\u200D\u2060\uFEFF]/g;
/** This many chunks in a row with nothing visible means the model is stuck, so the answer is stopped. */
const MAX_BLANK_CHUNKS = 40;
/** The model now and then misspells the name ("Fais al", "Faisl", "Faisil"); these are put right before they reach the browser. */
const NAME_TYPO = /\bFa(?:is|si)(?: al|al|il|l)?\b/g;
/** The end of the text that may still be an unfinished word, or a split name, so it waits for the next chunk. */
const UNFINISHED = /(?:\bFa\w*\s?\w*|\S+)$/;

const rateLimit = createRateLimit(20, 10 * 60 * 1000); // 20 messages per 10 minutes per visitor

type Message = { role: "user" | "assistant"; content: string };

function isMessage(value: unknown): value is Message {
  const m = value as Partial<Message> | null;
  return (m?.role === "user" || m?.role === "assistant") && typeof m.content === "string";
}

/** Checks the chat history sent by the browser. Returns the messages to use, or what is wrong as a string. */
function readMessages(body: unknown): Message[] | string {
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages) || !messages.every(isMessage)) return "Invalid request.";

  const question = messages.at(-1);
  if (question?.role !== "user" || !question.content.trim()) return "Please type a question.";
  if (question.content.length > MAX_QUESTION_LENGTH) return `Please keep your question under ${MAX_QUESTION_LENGTH} characters.`;

  return messages.slice(-MAX_HISTORY).map(({ role, content }) => ({
    role,
    content: content.slice(0, role === "user" ? MAX_QUESTION_LENGTH : MAX_ANSWER_LENGTH),
  }));
}

/** The last two questions together, so a follow-up such as "and before that?" still finds the right passages. */
const searchText = (messages: Message[]) =>
  messages
    .filter((m) => m.role === "user")
    .slice(-2)
    .map((m) => m.content)
    .join("\n");

/**
 * Only the visible answer text from Groq's stream. Leaving the loop early (the visitor left, or the model got stuck)
 * also cancels the Groq request.
 */
async function* answerText(completion: Stream<ChatCompletionChunk>) {
  let blank = 0;
  let pending = "";
  try {
    for await (const chunk of completion) {
      const text = chunk.choices[0]?.delta.content?.replace(INVISIBLE, "");
      if (text) {
        blank = 0;
        pending += text;
        const cut = pending.search(UNFINISHED);
        const ready = cut < 0 ? pending : pending.slice(0, cut);
        pending = pending.slice(ready.length);
        if (ready) yield ready.replace(NAME_TYPO, "Faisal");
      } else if (++blank > MAX_BLANK_CHUNKS) {
        console.error("Chat stream stopped: the model wrote nothing visible for too long");
        yield pending + CUT_OFF;
        return;
      }
    }
    if (pending) yield pending.replace(NAME_TYPO, "Faisal");
  } catch (error) {
    console.error("Chat stream failed:", error);
    yield CUT_OFF;
  }
}

/** Sends each piece of text to the browser as soon as it arrives. */
function toResponseStream(pieces: AsyncGenerator<string>) {
  return new ReadableStream<string>({
    async pull(controller) {
      const { value, done } = await pieces.next();
      if (done) controller.close();
      else controller.enqueue(value);
    },
    async cancel() {
      await pieces.return(undefined);
    },
  }).pipeThrough(new TextEncoderStream());
}

const errorResponse = (status: number, error: string, headers?: HeadersInit) =>
  Response.json({ error }, { status, headers });

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const retryAfter = rateLimit(ip);
  if (retryAfter > 0) {
    return errorResponse(429, `You've sent a lot of messages. Please wait a few minutes, or ${CONTACT}.`, {
      "Retry-After": String(retryAfter),
    });
  }

  const messages = readMessages(await request.json().catch(() => null));
  if (typeof messages === "string") return errorResponse(400, messages);

  try {
    const passages = await searchResume(searchText(messages));
    const completion = await getGroq().chat.completions.create(
      {
        model: GROQ_MODEL,
        messages: [{ role: "system", content: buildSystemPrompt(passages) }, ...messages],
        stream: true,
        temperature: 1, // recommended for gpt-oss (github.com/openai/gpt-oss); at 0.2 it garbled "Faisal" in our tests
        max_completion_tokens: 800, // includes the model's hidden reasoning, so this leaves room for both
        reasoning_effort: "low",
        include_reasoning: false,
      },
      { signal: request.signal },
    );
    return new Response(toResponseStream(answerText(completion)), {
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  } catch (error) {
    if (error instanceof RateLimitError) {
      return errorResponse(429, `The assistant is busy right now. Please try again in a minute, or ${CONTACT}.`);
    }
    if (!request.signal.aborted) console.error("Chat failed:", error);
    return errorResponse(503, `The assistant is unavailable right now. Please ${CONTACT}.`);
  }
}
