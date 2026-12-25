"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { profile, whatsappLink } from "@/data/site";
import { MAX_QUESTION_LENGTH } from "@/lib/chat-limits";
import { ChatMarkdown } from "./ChatMarkdown";
import { ChatIcon, CloseIcon, SendIcon, SparkleIcon } from "./icons";

type Message = { role: "user" | "assistant"; content: string; error?: boolean };

const STORAGE_KEY = "resume-chat";
const HINT_KEY = "resume-chat-hint-seen";
const HINT_DELAY_MS = 4000;
const name = profile.name.split(" ")[0];
const SUGGESTIONS = [
  `Where does ${name} work now?`,
  "What has he built with AI and RAG?",
  "What was his role on Fantasy Stars?",
  "What do people say about working with him?",
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [hint, setHint] = useState(false);
  const abort = useRef<AbortController | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // The conversation lives in this browser tab only (sessionStorage), never on the server.
  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage only exists in the browser
    if (saved) setMessages(JSON.parse(saved));
  }, []);
  useEffect(() => {
    if (!busy) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages, busy]);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [messages, open]);

  useEffect(() => {
    if (open) field.current?.focus();
  }, [open]);

  useEffect(() => () => abort.current?.abort(), []);

  // A one-line hint pops up once per visit, so visitors notice the assistant.
  useEffect(() => {
    if (sessionStorage.getItem(HINT_KEY)) return;
    const timer = setTimeout(() => setHint(true), HINT_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  const hideHint = () => {
    setHint(false);
    sessionStorage.setItem(HINT_KEY, "1");
  };

  const openChat = () => {
    hideHint();
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };

  async function ask(question: string) {
    question = question.trim();
    if (!question || busy) return;

    const history = [...messages.filter((m) => !m.error), { role: "user" as const, content: question }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    abort.current = new AbortController();

    const update = (content: string, error = false) =>
      setMessages((all) => [...all.slice(0, -1), { role: "assistant", content, error }]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) }),
        signal: abort.current.signal,
      });
      if (!response.ok || !response.body) {
        const { error } = await response.json().catch(() => ({ error: "Something went wrong. Please try again." }));
        return update(error, true);
      }

      // The answer arrives in small pieces; show it as it grows.
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let answer = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        answer += value;
        update(answer);
      }
      if (!answer) update("Sorry, I couldn't answer that. Please try asking another way.", true);
    } catch {
      if (!abort.current.signal.aborted) update("Couldn't reach the assistant. Check your connection and try again.", true);
    } finally {
      setBusy(false);
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  const onFieldKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      ask(input);
    }
  };

  return (
    <>
      {hint && !open && (
        <div className="chat-hint fixed right-5 bottom-[152px] z-50 flex max-w-[260px] items-start gap-1 rounded-2xl border border-[#2a2e38] bg-[#12151c] py-3 pr-2 pl-4 text-sm shadow-2xl sm:right-7 sm:bottom-[164px]">
          <button type="button" onClick={openChat} className="text-left leading-snug">
            <span className="font-semibold">Hi! I&apos;m {name}&apos;s AI assistant.</span>{" "}
            <span className="text-muted">Ask me about his experience, projects or skills.</span>
          </button>
          <button type="button" onClick={hideHint} aria-label="Hide hint" className="text-subtle -mt-1 shrink-0 rounded-full p-1 transition hover:text-white">
            <CloseIcon size={16} />
          </button>
        </div>
      )}

      <button
        ref={toggle}
        type="button"
        onClick={() => (open ? close() : openChat())}
        aria-expanded={open}
        aria-controls="resume-chat"
        aria-label={open ? "Close the assistant" : `Ask AI about ${name}'s work`}
        className={`chat-fab fixed right-5 bottom-[92px] z-50 flex h-12 items-center justify-center gap-2 rounded-full font-semibold shadow-lg transition hover:scale-105 sm:right-7 sm:bottom-[104px] ${
          open ? "w-12 text-white" : "text-accent px-5"
        }`}
      >
        {open ? (
          <CloseIcon />
        ) : (
          <>
            <SparkleIcon size={18} />
            <span className="text-[15px] text-white">
              Ask AI<span className="hidden sm:inline"> about {name}</span>
            </span>
          </>
        )}
      </button>

      {open && (
        <section
          id="resume-chat"
          role="dialog"
          aria-label={`Ask about ${name}'s work`}
          onKeyDown={(e) => e.key === "Escape" && close()}
          className="fixed inset-0 z-[60] flex flex-col bg-[#0b0d12] sm:inset-auto sm:right-7 sm:bottom-[164px] sm:h-[min(580px,calc(100dvh-196px))] sm:w-[380px] sm:rounded-3xl sm:border sm:border-[#23262f] sm:shadow-2xl"
        >
          <header className="flex items-center gap-3 border-b border-[#1c1f27] px-5 py-4">
            <span className="bg-accent/10 text-accent flex size-9 shrink-0 items-center justify-center rounded-full">
              <ChatIcon size={18} />
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              <h2 className="text-[15px] font-semibold">Ask about {name}&apos;s work</h2>
              <p className="text-subtle text-xs">AI answers from his résumé and this website</p>
            </div>
            <button type="button" onClick={close} aria-label="Close" className="text-muted rounded-full p-2 transition hover:text-white">
              <CloseIcon />
            </button>
          </header>

          <div ref={list} role="log" aria-live="polite" className="chat-log flex flex-1 flex-col gap-3 overflow-y-auto px-5 py-4">
            {messages.length === 0 ? (
              <div className="flex flex-col gap-3">
                <p className="text-muted text-sm leading-relaxed">
                  Hi! I can answer questions about {name}&apos;s experience, projects, skills and education. Try one of these:
                </p>
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => ask(s)}
                    className="hover:border-accent self-start rounded-2xl border border-[#2a2e38] px-3.5 py-2 text-left text-sm transition"
                  >
                    {s}
                  </button>
                ))}
              </div>
            ) : (
              messages.map((m, i) =>
                m.role === "user" ? (
                  <p key={i} className="bg-accent/15 max-w-[85%] self-end rounded-2xl rounded-br-md px-3.5 py-2.5 text-sm whitespace-pre-wrap">
                    {m.content}
                  </p>
                ) : (
                  <div
                    key={i}
                    className={`max-w-[90%] self-start rounded-2xl rounded-bl-md border px-3.5 py-2.5 text-sm leading-relaxed ${
                      m.error ? "border-[#4a2a2a] text-[#f3b4b4]" : "border-[#23262f] bg-[#12151c]"
                    }`}
                  >
                    {m.error ? m.content : m.content ? <ChatMarkdown text={m.content} /> : <span className="text-subtle animate-pulse">Thinking…</span>}
                  </div>
                ),
              )
            )}
          </div>

          <form onSubmit={submit} className="flex flex-col gap-2 border-t border-[#1c1f27] px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))]">
            <div className="flex items-end gap-2">
              <label htmlFor="resume-chat-input" className="sr-only">
                Your question
              </label>
              <textarea
                id="resume-chat-input"
                ref={field}
                rows={1}
                value={input}
                maxLength={MAX_QUESTION_LENGTH}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onFieldKey}
                placeholder="Ask a question…"
                className="focus:border-accent max-h-32 min-h-11 flex-1 resize-none rounded-2xl border border-[#2a2e38] bg-[#12151c] px-4 py-2.5 text-base outline-none field-sizing-content sm:text-sm"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label="Send"
                className="bg-accent text-ink flex size-11 shrink-0 items-center justify-center rounded-full transition disabled:opacity-40"
              >
                <SendIcon />
              </button>
            </div>
            <p className="text-subtle flex justify-between text-[11px]">
              <span>
                Hiring or a project?{" "}
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-accent underline">
                  WhatsApp
                </a>{" "}
                or{" "}
                <a href={`mailto:${profile.email}`} className="hover:text-accent underline">
                  email
                </a>
              </span>
              {input.length > MAX_QUESTION_LENGTH - 100 && (
                <span aria-live="polite">
                  {input.length}/{MAX_QUESTION_LENGTH}
                </span>
              )}
            </p>
          </form>
        </section>
      )}
    </>
  );
}
