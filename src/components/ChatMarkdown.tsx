import { Fragment, type ReactNode } from "react";

/**
 * Renders the small Markdown subset the assistant is told to use: paragraphs, "-" or "1." lists, **bold** and links.
 * It builds React elements (no raw HTML), so an answer can never inject markup into the page.
 */
export function ChatMarkdown({ text }: { text: string }) {
  return (
    <div className="flex flex-col gap-2">
      {toBlocks(clean(text)).map((block, i) =>
        block.type === "p" ? (
          <p key={i}>{inline(block.lines.join(" "))}</p>
        ) : (
          <List key={i} ordered={block.type === "ol"} items={block.lines} />
        ),
      )}
    </div>
  );
}

function List({ ordered, items }: { ordered: boolean; items: string[] }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={`flex flex-col gap-1 pl-5 ${ordered ? "list-decimal" : "list-disc"} marker:text-accent`}>
      {items.map((item, i) => (
        <li key={i}>{inline(item)}</li>
      ))}
    </Tag>
  );
}

type Block = { type: "p" | "ul" | "ol"; lines: string[] };

const BULLET = /^\s*[-*•]\s+(.*)$/;
const NUMBERED = /^\s*\d+[.)]\s+(.*)$/;

/** Tidies model output: plain hyphens and spaces, no empty "** **", and "#" headings become bold lines. */
const clean = (text: string) =>
  text
    .replace(/[\u2010\u2011]/g, "-")
    .replace(/[\u00a0\u202f]/g, " ")
    .replace(/\*\*\s*\*\*/g, "")
    .replace(/^\s*#{1,6}\s+(.*)$/gm, "**$1**\n");

/** Groups lines into paragraphs and lists. A blank line or a change of kind starts a new block. */
function toBlocks(text: string): Block[] {
  const blocks: Block[] = [];
  let current: Block | undefined;
  for (const line of text.split("\n")) {
    const item = line.match(BULLET) ?? line.match(NUMBERED);
    const type = !item ? "p" : BULLET.test(line) ? "ul" : "ol";
    if (!line.trim()) {
      current = undefined;
      continue;
    }
    if (current?.type !== type) blocks.push((current = { type, lines: [] }));
    current.lines.push(item ? item[1] : line.trim());
  }
  return blocks;
}

const INLINE = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\)|https?:\/\/[^\s)]*[^\s).,;:!?]|[\w.+-]+@[\w-]+\.[\w.-]*\w)/g;
const linkClass = "text-accent underline underline-offset-2 break-all";

/** Bold text, Markdown links, bare URLs and email addresses. Only http(s) and mailto links are allowed. */
function inline(text: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
    if (part.startsWith("**")) return <strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong>;

    const markdown = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    const [label, url] = markdown ? [markdown[1], markdown[2]] : [part, part];
    const href = /^https?:\/\//.test(url) ? url : url.includes("@") ? `mailto:${url.replace(/^mailto:/, "")}` : null;
    if (!href) return <Fragment key={i}>{label}</Fragment>;
    return (
      <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {label}
      </a>
    );
  });
}
