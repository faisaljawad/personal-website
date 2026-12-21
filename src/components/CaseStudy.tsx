import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "@/data/site";
import { whatsappLink } from "@/data/site";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { ArrowRight, WhatsAppIcon } from "./icons";

export type CaseStudyContent = {
  project: Project;
  eyebrow: string;
  titleMain: string;
  titleAccent: string;
  intro: string;
  meta: { label: string; value: string }[];
  stats?: { value: string; label: string }[];
  owned?: string[];
  built?: { title: string; detail: string }[];
  challenges?: { title: string; problem: string; solution: string }[];
  next: { href: string; name: string };
};

const sectionTitle = "font-display text-[36px] font-extrabold tracking-[-0.03em] sm:text-[40px]";

function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mx-auto flex max-w-[1240px] flex-wrap gap-x-16 gap-y-6 px-6 pt-[72px] sm:px-8">
      <h2 className={`${sectionTitle} flex-[1_1_280px]`}>{title}</h2>
      <div className="min-w-0 flex-[999_1_560px]">{children}</div>
    </section>
  );
}

export function CaseStudy({ c }: { c: CaseStudyContent }) {
  return (
    <>
      <section className="bg-grid relative -mt-[88px] overflow-hidden border-b border-[#1c1f27] pt-[88px] sm:-mt-[96px] sm:pt-[96px]">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[200px] left-[30%] h-[700px] w-[800px] rounded-full"
          style={{ background: "radial-gradient(circle, #3df2a026 0%, transparent 65%)" }}
        />
        <div className="relative mx-auto flex max-w-[1240px] flex-col gap-7 px-6 pt-20 pb-[72px] sm:px-8 sm:pt-24">
          <span className="text-accent font-mono text-[13px] tracking-widest uppercase">{c.eyebrow}</span>
          <h1 className="font-display text-[64px] leading-[0.92] font-extrabold tracking-[-0.045em] sm:text-[112px]">
            {c.titleMain} <span className="accent-word text-[1.1em]">{c.titleAccent}</span>
          </h1>
          <p className="text-muted max-w-[820px] text-xl leading-relaxed sm:text-[22px]">{c.intro}</p>
          <dl className="grid grid-cols-1 gap-3 pt-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.meta.map((m) => (
              <div key={m.label} className="border-line bg-panel flex flex-col gap-1.5 rounded-[18px] border px-[22px] py-5">
                <dt className="text-subtle font-mono text-xs uppercase">{m.label}</dt>
                <dd className="text-[17px] font-semibold">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {c.stats && (
        <section className="mx-auto max-w-[1240px] px-6 pt-[72px] sm:px-8">
          <dl className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {c.stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col-reverse gap-2 rounded-3xl p-8 ${
                  i === 0 ? "bg-accent text-ink" : "border-line bg-panel border"
                }`}
              >
                <dt className={i === 0 ? "" : "text-muted"}>{s.label}</dt>
                <dd className="font-display text-[72px] leading-none font-extrabold tracking-[-0.04em]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {c.project.architecture && (
        <section className="mx-auto flex max-w-[1240px] flex-col gap-8 px-6 pt-[100px] sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className={sectionTitle}>
              How it fits <span className="accent-word text-[1.14em]">together</span>
            </h2>
            <span className="text-subtle font-mono text-[13px]">{c.project.architecture.caption}</span>
          </div>
          <div className="bg-grid border-line rounded-[28px] border bg-[#0b0d12] px-6 py-14">
            <ArchitectureDiagram architecture={c.project.architecture} label={`${c.project.name} architecture`} />
          </div>
        </section>
      )}

      {c.owned && (
        <Row title="What I owned">
          <ul className="flex flex-wrap gap-2.5 text-[15px]">
            {c.owned.map((o) => (
              <li key={o} className="border-line-2 rounded-full border px-3.5 py-2">
                {o}
              </li>
            ))}
          </ul>
        </Row>
      )}

      {c.built && (
        <Row title="What I built">
          <ol className="flex flex-col gap-3">
            {c.built.map((b, i) => (
              <li key={b.title} className="border-line bg-panel flex items-start gap-5 rounded-[20px] border p-6">
                <span className="text-accent pt-1 font-mono text-sm">{String(i + 1).padStart(2, "0")}</span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-[21px] font-bold">{b.title}</h3>
                  <p className="text-muted leading-relaxed">{b.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Row>
      )}

      {c.challenges && (
        <section className="mx-auto flex max-w-[1240px] flex-col gap-8 px-6 pt-[100px] sm:px-8">
          <h2 className={sectionTitle}>
            Hard problems, <span className="accent-word text-[1.14em]">solved</span>
          </h2>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {c.challenges.map((ch, i) => (
              <article key={ch.title} className="border-line bg-panel flex flex-col gap-[18px] rounded-3xl border p-8">
                <span className="text-subtle font-mono text-xs tracking-widest">CHALLENGE {String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-[26px] font-extrabold tracking-[-0.02em]">{ch.title}</h3>
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs text-[#f2a65a]">PROBLEM</span>
                  <p className="text-muted leading-relaxed">{ch.problem}</p>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-accent font-mono text-xs">SOLUTION</span>
                  <p className="leading-relaxed text-[#d5d8df]">{ch.solution}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto flex max-w-[1240px] flex-wrap gap-5 px-6 pt-[120px] pb-[100px] sm:px-8">
        <Link
          href={c.next.href}
          className="group border-line bg-panel hover:border-line-2 flex flex-[1_1_460px] items-center justify-between gap-5 rounded-[28px] border p-9 transition"
        >
          <span className="flex flex-col gap-1.5">
            <span className="text-subtle font-mono text-xs">NEXT PROJECT</span>
            <span className="font-display text-[44px] font-extrabold tracking-[-0.03em]">{c.next.name}</span>
          </span>
          <span className="group-hover:bg-accent group-hover:text-ink flex size-14 items-center justify-center rounded-full border border-[#3a3e49] transition">
            <ArrowRight size={22} />
          </span>
        </Link>
        <a
          href={whatsappLink(`Hi Faisal, I saw your ${c.project.name} case study and I'm building something similar.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-accent text-ink flex flex-[1_1_460px] items-center justify-between gap-5 rounded-[28px] p-9 transition hover:brightness-110"
        >
          <span className="flex flex-col gap-1.5">
            <span className="font-mono text-xs">BUILDING SOMETHING SIMILAR?</span>
            <span className="font-display text-[36px] font-extrabold tracking-[-0.03em] sm:text-[44px]">Chat on WhatsApp</span>
          </span>
          <span className="bg-ink text-accent flex size-14 shrink-0 items-center justify-center rounded-full">
            <WhatsAppIcon size={24} />
          </span>
        </a>
      </section>
    </>
  );
}
