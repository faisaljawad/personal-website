import { toolkit } from "@/data/site";

const card = "rounded-3xl border border-line bg-panel p-8 flex flex-col justify-between gap-5";
const label = "font-mono text-xs tracking-widest text-subtle";
const big = "font-display text-[80px] leading-none font-extrabold tracking-[-0.045em] sm:text-[88px]";

export function Expertise() {
  return (
    <section id="expertise" className="mx-auto flex max-w-[1240px] flex-col gap-12 px-6 pt-28 sm:px-8 sm:pt-[120px]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display max-w-[680px] text-[44px] leading-[1.02] font-extrabold tracking-[-0.035em] sm:text-[56px]">
          One engineer, <span className="accent-word text-[1.14em]">the whole stack.</span>
        </h2>
        <p className="text-muted max-w-[400px] text-[17px] leading-relaxed">
          From database design to the App Store listing, I own features end to end, so nothing gets lost between teams.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className={`${card} min-h-[300px] sm:col-span-2`}>
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[13px]">
            <span className="border-line-2 rounded-[10px] border px-3.5 py-2.5">React / Next.js</span>
            <span className="text-subtle">→</span>
            <span className="border-line-2 rounded-[10px] border px-3.5 py-2.5">Angular</span>
            <span className="text-subtle">→</span>
            <span className="border-line-2 rounded-[10px] border px-3.5 py-2.5">Node.js / NestJS API</span>
            <span className="text-subtle">→</span>
            <span className="border-line-2 rounded-[10px] border px-3.5 py-2.5">PostgreSQL</span>
            <span className="text-subtle">→</span>
            <span className="text-accent border-accent/30 bg-accent/10 rounded-[10px] border px-3.5 py-2.5">
              LLM + Vector Search
            </span>
          </div>
          <div className="flex flex-col gap-2.5">
            <h3 className="font-display text-3xl font-bold">Multi-tenant AI platforms</h3>
            <p className="text-muted max-w-[520px] leading-relaxed">
              RAG over each tenant&apos;s own data, with isolated access control, localization and Azure CI/CD across dev,
              staging and production.
            </p>
          </div>
        </div>
        <div className="bg-accent text-ink flex flex-col justify-between gap-5 rounded-3xl p-8">
          <span className="font-mono text-xs tracking-widest">API PERFORMANCE</span>
          <div>
            <div className={big}>~50%</div>
            <p className="mt-2 leading-snug">faster responses on a high-traffic Node.js app</p>
          </div>
        </div>
        <div className={card}>
          <span className={label}>PAGE SPEED</span>
          <div>
            <div className={big}>80%</div>
            <p className="text-muted mt-2 leading-snug">faster page loads with SSR and compression</p>
          </div>
        </div>
        <div className={card}>
          <span className={label}>REAL-TIME</span>
          <div>
            <div className={big}>90%</div>
            <p className="text-muted mt-2 leading-snug">faster chat after moving to Socket.io</p>
          </div>
        </div>
        <div className={card}>
          <span className={label}>MOBILE</span>
          <div>
            <h3 className="font-display text-3xl font-bold">iOS and Android</h3>
            <p className="text-muted mt-2 leading-snug">Release management on App Store Connect and Google Play.</p>
          </div>
        </div>
        <div className={`${card} justify-start sm:col-span-2`}>
          <span className={label}>TOOLKIT</span>
          <ul className="flex flex-wrap gap-2 text-sm">
            {toolkit.map((t) => (
              <li key={t} className="border-line-2 rounded-full border px-3.5 py-2">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
