/**
 * Checks that the Groq key in .env works: `npm run groq:check`.
 * Sends one tiny request and prints the model's reply and your remaining free quota. It never prints the key.
 */
import Groq from "groq-sdk";

try {
  process.loadEnvFile(".env");
} catch {
  // No .env file: fall through to the message below.
}

const apiKey = process.env.GROQ_API_KEY;
const model = process.env.GROQ_MODEL || "openai/gpt-oss-120b";

async function main() {
  if (!apiKey) {
    console.error("GROQ_API_KEY is empty. Copy .env.example to .env and paste your key from https://console.groq.com/keys");
    process.exit(1);
  }

  const groq = new Groq({ apiKey, maxRetries: 0, timeout: 20_000 });
  const { data, response } = await groq.chat.completions
    .create({
      model,
      messages: [{ role: "user", content: "Reply with the single word: ready" }],
      max_completion_tokens: 200,
      reasoning_effort: "low",
    })
    .withResponse();

  const h = (name: string) => response.headers.get(name) ?? "?";
  console.log(`Groq key works. Model: ${data.model}`);
  console.log(`Reply: ${data.choices[0]?.message.content?.trim() || "(empty)"}`);
  console.log(`Tokens used: ${data.usage?.total_tokens ?? "?"}`);
  console.log(
    `Free quota left: ${h("x-ratelimit-remaining-requests")} of ${h("x-ratelimit-limit-requests")} requests today, ` +
      `${h("x-ratelimit-remaining-tokens")} of ${h("x-ratelimit-limit-tokens")} tokens this minute`,
  );
}

main().catch((error) => {
  if (error instanceof Groq.APIError) {
    const hint =
      error.status === 401 ? "The key was rejected. Create a new one at https://console.groq.com/keys"
      : error.status === 404 ? `Model "${model}" is not available. See https://console.groq.com/docs/models`
      : error.status === 429 ? "Rate limit reached. Wait a minute (or until tomorrow for the daily limit)."
      : "See the message above.";
    console.error(`Groq returned ${error.status ?? "an error"}: ${error.message}\n${hint}`);
  } else {
    console.error(error);
  }
  process.exit(1);
});
