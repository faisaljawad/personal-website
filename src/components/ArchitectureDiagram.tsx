import type { Architecture, DiagramNode } from "@/data/site";

const nodeStyles: Record<NonNullable<DiagramNode["variant"]>, string> = {
  default: "border border-line-2 bg-[#151820]",
  hub: "border border-accent bg-[#0f1a16]",
  dashed: "border border-dashed border-[#4a4f5c] bg-[#0b0d12]",
};

function Node({ node, compact }: { node: DiagramNode; compact?: boolean }) {
  const [main, accent] = node.title.split(" · ");
  return (
    <div
      className={`flex h-full flex-col items-center justify-center rounded-xl px-1.5 py-2 sm:px-2.5 text-center ${
        nodeStyles[node.variant ?? "default"]
      } ${compact ? "min-h-[64px]" : "min-h-[76px]"}`}
    >
      <span className={`font-semibold ${compact ? "text-[11px] sm:text-[13px]" : "text-[15px]"}`}>
        {main}
        {accent && <span className="text-accent font-normal"> · {accent}</span>}
      </span>
      <span className={`text-muted mt-0.5 leading-snug ${compact ? "text-[10px] sm:text-xs" : "text-[13px]"}`}>{node.detail}</span>
    </div>
  );
}

function DownArrow({ height = 40 }: { height?: number }) {
  return (
    <svg width="10" height={height} viewBox={`0 0 10 ${height}`} className="mx-auto block text-[#5e6370]" aria-hidden>
      <path d={`M5 0 V${height - 6}`} stroke="currentColor" strokeWidth="2" />
      <path d={`M1 ${height - 7} L5 ${height} L9 ${height - 7} Z`} fill="currentColor" />
    </svg>
  );
}

function SideArrow({ direction }: { direction: "right" | "left" }) {
  return (
    <svg viewBox="0 0 48 10" className="w-full text-[#5e6370]" preserveAspectRatio="none" aria-hidden>
      <path d="M2 5 H46" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
      {direction === "right" ? (
        <path d="M41 1 L48 5 L41 9 Z" fill="currentColor" />
      ) : (
        <path d="M7 1 L0 5 L7 9 Z" fill="currentColor" />
      )}
    </svg>
  );
}

export function ArchitectureDiagram({
  architecture,
  compact = false,
  label = "System architecture",
}: {
  architecture: Architecture;
  compact?: boolean;
  label?: string;
}) {
  const { top, hub, bottom, sideLinked } = architecture;
  const arrowH = compact ? 36 : 56;
  const withSide = sideLinked !== undefined && top.length === 3;
  const topCols = withSide ? (compact ? "1fr 24px 1fr 24px 1fr" : "1fr 40px 1fr 40px 1fr") : `repeat(${top.length}, minmax(0, 1fr))`;
  const description = [
    `${top.map((n) => n.title).join(", ")} connect to ${hub.title}.`,
    `${hub.title.split(" · ")[0]} uses ${bottom.map((n) => n.title).join(", ")}.`,
  ].join(" ");

  return (
    <figure className="m-0 overflow-x-auto" aria-label={label}>
      <figcaption className="sr-only">{description}</figcaption>
      <div className={`mx-auto ${compact ? "max-w-[700px] min-w-[300px]" : "max-w-[1000px] min-w-[600px]"}`}>
        {/* clients */}
        <div
          className={`grid items-center ${top.length === 1 ? "mx-auto max-w-[280px]" : ""}`}
          style={{ gridTemplateColumns: topCols }}
        >
          {withSide ? (
            <>
              <Node node={top[0]} compact={compact} />
              <SideArrow direction="right" />
              <Node node={top[1]} compact={compact} />
              <SideArrow direction="left" />
              <Node node={top[2]} compact={compact} />
            </>
          ) : (
            top.map((n) => <Node key={n.title} node={n} compact={compact} />)
          )}
        </div>
        <div
          className={`grid ${top.length === 1 ? "mx-auto max-w-[280px]" : ""}`}
          style={{ gridTemplateColumns: topCols }}
        >
          {withSide ? (
            <>
              <DownArrow height={arrowH} />
              <span />
              <span />
              <span />
              <DownArrow height={arrowH} />
            </>
          ) : (
            top.map((n) => <DownArrow key={n.title} height={arrowH} />)
          )}
        </div>
        {/* hub */}
        <Node node={hub} compact={compact} />
        {/* services */}
        <div
          className="grid"
          style={{ gridTemplateColumns: `repeat(${bottom.length}, minmax(0, 1fr))`, columnGap: compact ? 8 : 24 }}
        >
          {bottom.map((n) => (
            <DownArrow key={n.title} height={arrowH} />
          ))}
          {bottom.map((n) => (
            <Node key={n.title} node={n} compact={compact} />
          ))}
        </div>
      </div>
    </figure>
  );
}
