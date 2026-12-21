import { experience, profile } from "@/data/site";
import { DownloadIcon } from "./icons";

export function Experience() {
  return (
    <section id="experience" className="mx-auto flex max-w-[1240px] flex-wrap gap-12 px-6 pt-32 sm:px-8 sm:pt-[140px]">
      <div className="flex flex-[1_1_300px] flex-col items-start gap-5">
        <h2 className="font-display text-[44px] leading-[1.02] font-extrabold tracking-[-0.035em] sm:text-[56px]">
          Career <span className="accent-word text-[1.14em]">path</span>
        </h2>
        <a
          href={profile.resume}
          download
          className="hover:border-accent flex items-center gap-2 rounded-full border border-[#3a3e49] px-[22px] py-3.5 font-semibold transition"
        >
          <DownloadIcon />
          Download resume
        </a>
      </div>
      <ol className="border-line-2 flex min-w-0 flex-[999_1_620px] flex-col gap-10 border-l pl-9">
        {experience.map((e) => (
          <li key={e.title} className="relative flex flex-col gap-1.5">
            <span
              aria-hidden
              className={`absolute top-1.5 -left-[43px] size-[13px] rounded-full ${
                e.current ? "bg-accent" : "border-2 border-[#5a5f6b] bg-ink"
              }`}
            />
            <span className={`font-mono text-[13px] uppercase ${e.current ? "text-accent" : "text-subtle"}`}>{e.period}</span>
            <h3 className="font-display text-[22px] font-bold sm:text-[26px]">{e.title}</h3>
            <p className="text-muted leading-relaxed">{e.detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
