import { profile, whatsappLink } from "@/data/site";
import { ArrowUpRight, MailIcon, WhatsAppIcon } from "./icons";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-[1240px] px-6 pt-32 pb-28 sm:px-8 sm:pt-[140px] sm:pb-[120px]">
      <div className="bg-grid relative flex flex-wrap items-center gap-12 overflow-hidden rounded-[36px] border border-[#23262f] bg-[#0c0e13] px-5 py-12 sm:px-14 sm:py-[72px]">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-[300px] -left-[200px] size-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, #3df2a026 0%, transparent 65%)" }}
        />
        <div className="relative flex min-w-0 flex-[999_1_460px] flex-col gap-5">
          <span className="text-accent font-mono text-[13px] tracking-widest">LET&apos;S WORK TOGETHER</span>
          <h2 className="font-display text-[48px] leading-[0.98] font-extrabold tracking-[-0.04em] sm:text-[72px]">
            Have a product in mind? <span className="accent-word text-[1.1em]">Let&apos;s build it.</span>
          </h2>
          <p className="text-muted max-w-[520px] text-lg leading-relaxed">
            Message me directly. Based in {profile.location.split(",")[0]} ({profile.timezone}) and working with teams
            worldwide.
          </p>
        </div>
        <div className="relative flex min-w-0 flex-[1_1_380px] flex-col gap-3.5">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-ink flex items-center gap-[18px] rounded-3xl px-5 py-[22px] sm:px-7 sm:py-[26px] transition hover:brightness-110"
          >
            <span className="bg-ink text-accent flex size-14 shrink-0 items-center justify-center rounded-2xl">
              <WhatsAppIcon size={26} />
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="font-display text-xl font-extrabold sm:text-[22px]">Chat on WhatsApp</span>
              <span className="font-mono text-sm">{profile.phoneDisplay}</span>
            </span>
            <ArrowUpRight size={24} className="hidden shrink-0 sm:block" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="border-line-2 hover:border-accent flex items-center gap-[18px] rounded-3xl border bg-[#151820] px-5 py-[22px] transition sm:px-7 sm:py-[26px]"
          >
            <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#22262f]">
              <MailIcon size={26} />
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="font-display text-xl font-extrabold sm:text-[22px]">Send an email</span>
              <span className="text-muted font-mono text-[13px] break-all sm:text-sm">{profile.email}</span>
            </span>
            <ArrowUpRight size={24} className="hidden shrink-0 sm:block" />
          </a>
          <div className="flex flex-wrap gap-2.5 pt-1 text-[15px] font-medium">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="border-line-2 hover:border-accent rounded-full border px-[18px] py-3 transition">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="border-line-2 hover:border-accent rounded-full border px-[18px] py-3 transition">
              GitHub
            </a>
            <a href={profile.resume} download className="border-line-2 hover:border-accent rounded-full border px-[18px] py-3 transition">
              Resume PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
