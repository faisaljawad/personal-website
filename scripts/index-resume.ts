/**
 * Rebuilds src/data/resume-index.json from the résumé PDF and the website's own content (src/data).
 * Runs by itself before `npm run dev` and `npm run build`, so the chatbot always matches the site.
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { extractText, getDocumentProxy } from "unpdf";
import { profile } from "../src/data/site";
import { embed } from "../src/lib/resume/embed";
import { splitResume } from "../src/lib/resume/passages";
import { sitePassages } from "../src/lib/resume/site-passages";

const OUTPUT = path.join("src", "data", "resume-index.json");

async function main() {
  const pdf = await getDocumentProxy(new Uint8Array(await readFile(path.join("public", profile.resume))));
  const { text } = await extractText(pdf, { mergePages: false });
  const passages = [...splitResume(text.join("\n")), ...sitePassages()];

  const index = [];
  for (const passage of passages) {
    // One vector per line: a job's achievements each match on their own, while the answer gets the whole job.
    const vectors = [];
    for (const line of passage.text.split("\n")) {
      vectors.push((await embed(`${passage.section}: ${line}`)).map((v) => Number(v.toFixed(4))));
    }
    index.push({ ...passage, vectors });
  }
  // One passage per line keeps git diffs readable.
  await writeFile(OUTPUT, `[\n${index.map((entry) => JSON.stringify(entry)).join(",\n")}\n]\n`);

  if (process.argv.includes("--print")) {
    for (const p of passages) console.log(`\n[${p.id}] ${p.section}\n${p.text}`);
    console.log();
  }
  console.log(`Chatbot index: ${passages.length} passages written to ${OUTPUT}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
