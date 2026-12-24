import "server-only";
import Groq from "groq-sdk";

/**
 * The chat model. `openai/gpt-oss-120b` is a production model on Groq's free plan (checked Dec 2026).
 * The Llama 3.x models are past their shutdown date, see https://console.groq.com/docs/deprecations.
 * Set GROQ_MODEL in .env (or in Vercel) to try another model without changing code.
 */
export const GROQ_MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-120b";

let client: Groq | undefined;

/**
 * Returns the Groq client. The key is read on the server only: the `server-only` import above makes the build
 * fail if this file is ever imported into a Client Component. The key is checked when the chat is used, not at
 * build time, so the site still builds and runs without one.
 */
export function getGroq(): Groq {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error("GROQ_API_KEY is not set. Copy .env.example to .env and add your key.");
  client ??= new Groq({ apiKey, maxRetries: 1, timeout: 15_000 });
  return client;
}
