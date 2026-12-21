"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { recommendations, recommendationsUrl, type Recommendation } from "@/data/site";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "./icons";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .filter((c) => /[A-Za-z]/.test(c))
    .slice(0, 2)
    .join("")
    .toUpperCase();

function Card({ r }: { r: Recommendation }) {
  const name = r.profileUrl ? (
    <a href={r.profileUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition">
      {r.name}
    </a>
  ) : (
    r.name
  );

  return (
    <li className="flex h-[460px] w-[86vw] max-w-[420px] shrink-0 snap-start flex-col rounded-3xl border border-[#23262f] bg-[#0e1015] p-6 sm:h-[480px] sm:w-[420px] sm:p-7">
      <span aria-hidden className="accent-word -mb-3 text-[64px] leading-none">
        &ldquo;
      </span>
      <blockquote
        tabIndex={0}
        aria-label={`Recommendation from ${r.name}`}
        className="recs-quote text-muted -mr-2 flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto pr-3 pb-6 text-[15px] leading-relaxed outline-none focus-visible:ring-1 focus-visible:ring-[#3a3e49]"
      >
        {r.quote.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </blockquote>
      <div className="flex items-center gap-3.5 border-t border-[#1c1f27] pt-5">
        <span className="bg-accent/10 text-accent font-display flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold">
          {initials(r.name)}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-[15px] font-semibold">{name}</span>
          <span className="text-muted truncate text-[13px]">{r.title}</span>
          <span className="text-subtle font-mono text-[11px] uppercase">
            {r.relationship} · {r.date}
          </span>
        </span>
      </div>
    </li>
  );
}

export function Recommendations() {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  if (recommendations.length === 0) return null;

  const btn =
    "flex size-12 items-center justify-center rounded-full border border-[#3a3e49] transition enabled:hover:border-accent enabled:hover:text-accent disabled:opacity-30";

  return (
    <section id="recommendations" className="pt-32 sm:pt-[140px]">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-end justify-between gap-6 px-6 sm:px-8">
        <div className="flex flex-col gap-4">
          <span className="text-accent font-mono text-[13px] tracking-widest">
            {recommendations.length} LINKEDIN RECOMMENDATIONS
          </span>
          <h2 className="font-display text-[44px] leading-[1.02] font-extrabold tracking-[-0.035em] sm:text-[56px]">
            Kind <span className="accent-word text-[1.14em]">words</span>
          </h2>
          <p className="text-muted max-w-[520px] text-lg leading-relaxed">
            From the founders, managers, clients and teammates I&apos;ve shipped with.{" "}
            <a
              href={recommendationsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-fg hover:text-accent inline-flex items-center gap-1 underline decoration-[#3a3e49] underline-offset-4 transition"
            >
              Read them on LinkedIn
              <ArrowUpRight size={16} />
            </a>
          </p>
        </div>
        <div className="hidden gap-3 sm:flex">
          <button type="button" aria-label="Previous recommendations" className={btn} disabled={edge.start} onClick={() => scroll(-1)}>
            <ArrowLeft size={20} />
          </button>
          <button type="button" aria-label="Next recommendations" className={btn} disabled={edge.end} onClick={() => scroll(1)}>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <ul
        ref={track}
        onScroll={update}
        aria-label="Recommendations"
        className="recs-track mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain scroll-px-6 px-6 pb-4 sm:scroll-px-8 sm:px-8 xl:scroll-px-[max(2rem,calc((100vw-1240px)/2+2rem))] xl:px-[max(2rem,calc((100vw-1240px)/2+2rem))]"
      >
        {recommendations.map((r) => (
          <Card key={r.name} r={r} />
        ))}
      </ul>
      <p className="text-subtle mt-2 px-6 font-mono text-xs sm:hidden">Swipe for more →</p>
    </section>
  );
}
