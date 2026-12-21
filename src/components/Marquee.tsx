import { techMarquee } from "@/data/site";

export function Marquee() {
  const items = [...techMarquee, ...techMarquee];
  return (
    <div className="overflow-hidden border-b border-[#1c1f27] py-6" aria-label="Tech stack">
      <ul className="marquee-track font-display flex w-max gap-12 text-[34px] font-bold whitespace-nowrap text-[#5e6370]">
        {items.map((t, i) => (
          <li key={i} className="flex items-center gap-12" aria-hidden={i >= techMarquee.length}>
            <span>{t}</span>
            <span className="text-accent" aria-hidden>
              ✦
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
