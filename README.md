# Faisal Jawad · Portfolio

Personal portfolio of Faisal Jawad, Principal Full Stack Engineer. Built with Next.js (App Router), TypeScript and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit content

Almost everything on the site lives in `src/data/site.ts`:

- `profile`: name, role, email, WhatsApp number, links, resume path
- `projects`: project cards, screenshots and architecture diagrams
- `experience`: career timeline
- `toolkit` / `techMarquee`: skills

Case study text is in `src/data/case-studies.ts`, and the pages are in `src/app/work/<slug>/page.tsx`. Images are in `public/images`, the resume in `public/resume`.

## Résumé chatbot

A chat button (above the WhatsApp button) opens an assistant that answers visitors' questions from the résumé PDF and the website's own content: projects, case studies, toolkit and recommendations. It declines other topics and points to WhatsApp or email, and it never guesses experience, salary or availability. It is free to run: the answers come from Groq's free plan, and everything else runs inside the site.

### Architecture

What runs where. Everything except Groq runs inside this Next.js app: the embedding model and the index ship with the chat function, so only the question, the matching passages and the answer ever leave Vercel.

```mermaid
flowchart TB
    subgraph client["① Visitor's browser"]
        Widget["ChatWidget.tsx<br/>Ask AI button · hint · chat panel"]
        Markdown["ChatMarkdown.tsx<br/>renders the answer, no raw HTML"]
        Store[("sessionStorage<br/>conversation, this tab only")]
        Widget --> Markdown
        Widget <--> Store
    end

    subgraph vercel["② Vercel"]
        Firewall{{"Firewall rate rule (optional)"}}
        subgraph fn["Function: POST /api/chat · route.ts"]
            Guard["1 · Check<br/>rate-limit.ts: 20 msgs / 10 min per IP<br/>chat-limits.ts: 500 characters"]
            Retrieve["2 · Retrieve<br/>embed.ts: question → vector<br/>search.ts: meaning + keywords"]
            Build["3 · Prompt<br/>prompt.ts: rules + passages<br/>experience.ts: exact durations"]
            Stream["5 · Stream guard<br/>strips invisible characters, fixes name typos,<br/>cuts off stalled answers"]
            Guard --> Retrieve --> Build
        end
        Index[("resume-index.json<br/>51 passages + vectors, in memory")]
        Model[("MiniLM model<br/>onnxruntime-node, no API")]
        Secret[/"GROQ_API_KEY<br/>server-only"/]
        Index -.-> Retrieve
        Model -.-> Retrieve
        Firewall --> Guard
    end

    Groq["③ Groq API · free plan<br/>4 · openai/gpt-oss-120b writes the answer<br/>groq.ts: 15 s timeout, 1 retry"]

    subgraph buildtime["Build time · npm run index, before every dev and build"]
        PDF["Résumé PDF<br/>public/resume/"] --> Indexer
        Data["src/data/site.ts<br/>src/data/case-studies.ts"] --> Indexer
        Indexer["scripts/index-resume.ts<br/>passages.ts · site-passages.ts"]
    end

    Widget -- "question + last 6 messages" --> Firewall
    Build -- "system prompt + conversation" --> Groq
    Secret -.-> Groq
    Groq -- "token stream" --> Stream
    Stream -- "plain-text stream" --> Widget
    Indexer -- "writes, bundled with the function" --> Index
```

### How it works

It uses retrieval-augmented generation (RAG): the résumé and site content are split into short passages ahead of time, and each question is answered from only the passages that match it.

```mermaid
flowchart TD
    subgraph build["Before every npm run dev / npm run build"]
        PDF["public/resume/Faisal-Jawad-Resume.pdf"] -->|"unpdf reads the text"| Split["Split into 51 passages<br/>(17 from the résumé, 34 from the website)"]
        Site["src/data/site.ts<br/>src/data/case-studies.ts"] --> Split
        Split -->|"MiniLM model, in models/"| Vectors["One vector per line of each passage"]
        Vectors --> Index[("src/data/resume-index.json")]
    end

    subgraph browser["Visitor's browser"]
        Panel["Chat panel<br/>src/components/ChatWidget.tsx"]
        History[("sessionStorage<br/>this tab only")]
        Panel <--> History
    end

    subgraph server["Vercel function: POST /api/chat"]
        Limit{"Rate limit<br/>20 messages / 10 min per IP"}
        Check{"Valid question?<br/>500 characters max"}
        Embed["Embed the question<br/>(same MiniLM model)"]
        Search["Hybrid search<br/>meaning + keywords"]
        Prompt["Grounded prompt<br/>rules + top passages"]
    end

    Groq["Groq API<br/>openai/gpt-oss-120b"]

    Panel -->|"question + last 6 messages"| Limit
    Limit -->|"over the limit"| Busy["429: wait, or use WhatsApp / email"]
    Limit --> Check
    Check -->|"empty or too long"| Bad["400 with a message"]
    Check --> Embed --> Search
    Index -.->|"loaded into memory"| Search
    Search -->|"best 8 passages + career, education,<br/>project list, contact"| Prompt
    Prompt --> Groq
    Groq -->|"answer, word by word"| Panel
```

One question, step by step:

```mermaid
sequenceDiagram
    actor V as Visitor
    participant UI as Chat panel (browser)
    participant API as /api/chat (server)
    participant IDX as Résumé index (in memory)
    participant LLM as Groq LLM

    V->>UI: Types "Where does Faisal work now?"
    UI->>API: POST question + recent messages
    API->>API: Rate limit and 500-character check
    API->>IDX: Embed the question, find the closest passages
    IDX-->>API: Cynosoft passages + career + contact
    API->>LLM: Rules + passages + conversation (stream)
    LLM-->>API: Answer tokens
    API-->>UI: Plain-text stream
    UI-->>V: Answer appears as it is written
    UI->>UI: Save the conversation in sessionStorage
```

### Files

| File | What it does |
|---|---|
| `scripts/index-resume.ts` | `npm run index`: reads the PDF and the site's data files, splits them, embeds each passage, writes the index. Add `-- --print` to read the passages. |
| `src/lib/resume/passages.ts` | Splits the résumé text into passages: one per skill group, one per job (with all its achievements). Update `SECTIONS` here if the PDF's headings change. |
| `src/lib/resume/site-passages.ts` | Turns `src/data/site.ts` and `src/data/case-studies.ts` into passages. |
| `src/lib/resume/embed.ts` | Turns text into a vector with the local model (no API key). |
| `src/lib/resume/search.ts` | Hybrid search: meaning (a passage scores by its best-matching line) plus keywords, so company and tool names match exactly. Recommendations are used only when the question asks about them. |
| `src/lib/resume/experience.ts` | Works out total and per-job experience (years and months) from the résumé's dates on the day of each question, because language models miscount dates. |
| `src/lib/resume/prompt.ts` | The assistant's rules, the experience durations and the passages it may use. Edit the rules here. |
| `src/lib/groq.ts` | The Groq client and model. Server-only: the key never reaches the browser. |
| `src/lib/rate-limit.ts` | Per-visitor limit, kept in server memory. |
| `src/lib/chat-limits.ts` | The 500-character question limit, shared by the route and the panel. |
| `src/app/api/chat/route.ts` | The endpoint: checks, search, prompt, streamed answer (with the stream guard), friendly errors. |
| `src/components/ChatWidget.tsx` | The "Ask AI" button, the once-per-visit hint and the chat panel: suggested questions, keyboard and mobile support. |
| `src/components/ChatMarkdown.tsx` | Renders the answer's simple Markdown (bold, bullets, links) without raw HTML. |
| `models/all-MiniLM-L6-v2/` | The open-source embedding model (Apache 2.0, 23 MB). |

### Set up

1. Create a free key at https://console.groq.com/keys.
2. Copy `.env.example` to `.env` and paste the key after `GROQ_API_KEY=`. Git ignores `.env`; never commit it.
3. Run `npm run groq:check`. It sends one tiny request and shows your remaining free quota, never the key.
4. Run `npm run dev` and click the chat button at the bottom right.

To change what the bot knows, replace the PDF or edit the files in `src/data`, then run `npm run dev` or `npm run build`; the index is rebuilt automatically.

### Limits to know

- **Groq free plan:** about 10 requests a minute, 100 a day and 8,000 tokens a minute for the whole site (see https://console.groq.com/settings/limits). Recommendations are sent only when a question is about them (words like "recommend", "say", "colleagues", or a recommender's name), at most 3 at a time, to stay inside this. One answer uses roughly 2,000–3,000 tokens. When Groq's limit is reached, visitors see a friendly message pointing to WhatsApp and email.
- **Rate limit:** 20 messages per 10 minutes per visitor. It is kept in server memory, so each Vercel instance counts separately and counts reset on restart. That is enough to stop one visitor using up the free quota.
- **Model:** `openai/gpt-oss-120b` by default. Set `GROQ_MODEL` to switch, for example to `openai/gpt-oss-20b`. Check https://console.groq.com/docs/deprecations from time to time.
- **Size:** the chat function carries the model and its Linux runtime, about 73 MB, well under Vercel's 250 MB function limit.

### Go live

1. In Vercel → **Settings → Environment Variables**, add `GROQ_API_KEY` (Production and Preview), and optionally `GROQ_MODEL`.
2. Redeploy, open the live site and ask a question.
3. If answers stop, check Vercel → **Logs** for `Chat failed` and Groq's usage page for the daily limit.

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository. The defaults for Next.js work as is.
3. After the first deploy, set `NEXT_PUBLIC_SITE_URL` in **Settings → Environment Variables** to the live URL (for example `https://faisaljawad.vercel.app` or your own domain) and redeploy, so the share previews and sitemap use the right address.
