import Image from "next/image";
import { profile, projects, whatsappLink } from "@/data/site";
import { MailIcon, SparkleIcon, WhatsAppIcon } from "./icons";

export function Hero() {
  return (
    <section className="bg-grid relative -mt-[88px] overflow-hidden border-b border-[#1c1f27] pt-[88px] sm:-mt-[96px] sm:pt-[96px]">
      <div
        aria-hidden
        className="pointer-events-none absolute top-[8%] -right-[10%] size-[760px] rounded-full"
        style={{ background: "radial-gradient(circle, #3df2a033 0%, #3df2a00a 40%, transparent 70%)" }}
      />
      <div className="relative mx-auto flex max-w-[1240px] flex-wrap items-end gap-12 px-6 pt-14 sm:px-8 sm:pt-[72px]">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-7 pb-12 lg:pb-[88px]">
          <div className="flex items-center gap-2.5 self-start rounded-full border border-[#23262f] bg-[#0e1015] py-2 pr-4 pl-3 text-sm text-[#c9cdd6]">
            <span className="pulse bg-accent size-[9px] rounded-full" />
            Open to new projects and full-time roles
          </div>
          <h1 className="font-display text-[52px] leading-[0.98] font-extrabold tracking-[-0.035em] sm:text-[72px] lg:text-[84px]">
            I turn ideas into products that <span className="accent-word text-[1.14em]">scale.</span>
          </h1>
          <p className="text-muted max-w-[560px] text-lg leading-relaxed sm:text-xl">{profile.summary}</p>
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-ink flex items-center gap-2.5 rounded-full px-7 py-[18px] text-[17px] font-semibold transition hover:brightness-110"
            >
              <WhatsAppIcon />
              Chat on WhatsApp
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="hover:border-accent flex items-center gap-2.5 rounded-full border border-[#3a3e49] px-7 py-[18px] text-[17px] font-semibold transition"
            >
              <MailIcon />
              Email me
            </a>
          </div>
          <div className="flex flex-col gap-3.5 pt-3">
            <span className="text-subtle font-mono text-xs tracking-widest">PRODUCTS I&apos;VE SHIPPED FOR</span>
            <ul className="font-display text-subtle flex flex-wrap gap-x-8 gap-y-3 text-xl font-bold">
              {projects.map((p) => (
                <li key={p.slug}>{p.name}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative min-h-[560px] w-full max-w-[520px] min-w-0 flex-[1_1_440px] self-stretch sm:min-h-[640px]">
          <div className="absolute inset-[40px_0_0_0] overflow-hidden rounded-t-[32px] border border-b-0 border-[#23262f] bg-gradient-to-b from-[#151922] to-[#0b0d12]">
            <div
              aria-hidden
              className="font-display absolute inset-x-0 top-5 text-center text-[230px] leading-none font-extrabold tracking-[-10px] text-white/[0.03]"
            >
              {profile.initials}
            </div>
            <div
              aria-hidden
              className="absolute top-[18%] left-1/2 size-[380px] -translate-x-1/2 rounded-full"
              style={{ background: "radial-gradient(circle, #3df2a040 0%, transparent 68%)" }}
            />
          </div>
          <Image
            src="/images/portrait.webp"
            alt={`Portrait of ${profile.name}`}
            width={1200}
            height={1600}
            priority
            sizes="(max-width: 640px) 90vw, 470px"
            className="absolute bottom-0 left-1/2 w-[min(470px,100%)] -translate-x-1/2"
          />
          <div className="absolute top-[84px] left-0 flex flex-col gap-0.5 rounded-2xl border border-[#2a2e38] bg-[#12151c]/90 px-[18px] py-3.5 backdrop-blur sm:-left-7">
            <span className="font-display text-accent text-3xl font-extrabold">6+ yrs</span>
            <span className="text-muted text-[13px]">shipping production code</span>
          </div>
          <div className="absolute right-0 bottom-[100px] flex sm:bottom-[150px] items-center gap-3 rounded-2xl border border-[#2a2e38] bg-[#12151c]/90 px-[18px] py-3.5 backdrop-blur sm:-right-5">
            <span className="bg-accent/10 text-accent flex size-[38px] items-center justify-center rounded-[10px]">
              <SparkleIcon />
            </span>
            <span className="flex flex-col">
              <span className="text-[15px] font-semibold">AI · RAG · LLMs</span>
              <span className="text-muted text-[13px]">in production</span>
            </span>
          </div>
          <div className="absolute bottom-7 left-6 flex flex-col gap-0.5 rounded-[14px] border border-[#2a2e38] bg-[#12151c]/90 px-4 py-3 backdrop-blur">
            <span className="text-[15px] font-semibold">Principal Software Engineer</span>
            <span className="text-muted font-mono text-xs">@ {profile.currentCompany}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
