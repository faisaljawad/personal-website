import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/data/site";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { ArrowUpRight } from "./icons";

function BrowserFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="bg-panel-2 px-7 pt-7">
      <div className="border-line-2 overflow-hidden rounded-t-xl border border-b-0">
        <div className="flex h-7 items-center gap-1.5 bg-[#1a1d25] px-3" aria-hidden>
          <span className="size-2 rounded-full bg-[#3a3e49]" />
          <span className="size-2 rounded-full bg-[#3a3e49]" />
          <span className="size-2 rounded-full bg-[#3a3e49]" />
        </div>
        <Image
          src={src}
          alt={alt}
          width={1440}
          height={900}
          sizes="(max-width: 1024px) 90vw, 560px"
          className="aspect-video w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
        />
      </div>
    </div>
  );
}

function projectHref(p: Project) {
  return p.caseStudy ? `/work/${p.slug}` : (p.url ?? "#");
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const external = !project.caseStudy;
  return (
    <Link
      href={projectHref(project)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group border-line bg-panel hover:border-line-2 flex flex-col overflow-hidden rounded-[28px] border transition"
    >
      {project.image ? (
        <BrowserFrame src={project.image} alt={`${project.name} landing page`} />
      ) : project.architecture ? (
        <div className="bg-grid border-line flex min-h-[350px] flex-col justify-center gap-3.5 border-b bg-[#0b0d12] px-3 py-6 sm:px-4">
          <div className="text-subtle mx-auto flex w-full max-w-[520px] justify-between font-mono text-xs tracking-widest">
            <span>SYSTEM ARCHITECTURE</span>
            <span>{project.architecture.caption}</span>
          </div>
          <ArchitectureDiagram architecture={project.architecture} compact label={`${project.name} architecture`} />
        </div>
      ) : null}
      <div className="flex items-start justify-between gap-5 p-7">
        <div className="flex flex-col gap-2">
          <span className="text-accent font-mono text-xs uppercase">
            {String(index + 1).padStart(2, "0")} · {project.category}
          </span>
          <h3 className="font-display text-3xl font-bold">{project.name}</h3>
          <p className="text-muted leading-relaxed">{project.summary}</p>
          {project.domain && <span className="text-subtle font-mono text-xs">{project.domain} ↗</span>}
        </div>
        <span className="group-hover:bg-accent group-hover:text-ink group-hover:border-accent flex size-11 shrink-0 items-center justify-center rounded-full border border-[#3a3e49] transition">
          <ArrowUpRight size={18} />
        </span>
      </div>
    </Link>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <Link
      href={projectHref(project)}
      className="group border-line bg-panel hover:border-line-2 flex flex-wrap overflow-hidden rounded-[28px] border transition"
    >
      <div className="flex flex-[1_1_440px] flex-col justify-between gap-9 p-8 sm:p-11">
        <div className="flex flex-col gap-[18px]">
          <span className="text-accent font-mono text-[13px] uppercase">01 · {project.category}</span>
          <h3 className="font-display text-5xl leading-none font-extrabold tracking-[-0.03em]">{project.name}</h3>
          <p className="text-muted text-[17px] leading-relaxed">{project.summary}</p>
          {project.stats && (
            <dl className="flex flex-wrap gap-7">
              {project.stats.map((s, i) => (
                <div key={s.label} className="flex flex-col-reverse gap-0.5">
                  <dt className="text-muted text-[13px]">{s.label}</dt>
                  <dd className={`font-display text-[34px] font-extrabold ${i === 0 ? "text-accent" : ""}`}>{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {project.tags && (
            <ul className="flex flex-wrap gap-2 text-[13px]">
              {project.tags.map((t) => (
                <li key={t} className="border-line-2 rounded-full border px-3 py-1.5">
                  {t}
                </li>
              ))}
            </ul>
          )}
        </div>
        <span className="flex items-center gap-3 font-semibold">
          <span className="bg-accent text-ink flex size-12 items-center justify-center rounded-full transition group-hover:rotate-45">
            <ArrowUpRight />
          </span>
          View case study
        </span>
      </div>
      {project.architecture && (
        <div className="bg-grid border-line flex min-w-0 flex-[999_1_560px] flex-col justify-center gap-5 border-t bg-[#0b0d12] px-3 py-9 sm:px-6 lg:border-t-0 lg:border-l">
          <div className="text-subtle mx-auto flex w-full max-w-[700px] justify-between font-mono text-xs tracking-widest">
            <span>SYSTEM ARCHITECTURE</span>
            <span>{project.architecture.caption}</span>
          </div>
          <ArchitectureDiagram architecture={project.architecture} compact label={`${project.name} architecture`} />
        </div>
      )}
    </Link>
  );
}

export function Work() {
  const [featured, ...rest] = projects;
  return (
    <section id="work" className="mx-auto flex max-w-[1240px] flex-col gap-12 px-6 pt-32 sm:px-8 sm:pt-[140px]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display text-[44px] leading-[1.02] font-extrabold tracking-[-0.035em] sm:text-[56px]">
          Selected <span className="accent-word text-[1.14em]">work</span>
        </h2>
        <span className="text-subtle font-mono text-[13px]">
          {String(projects.length).padStart(2, "0")} PROJECTS · 2020 TO NOW
        </span>
      </div>
      <FeaturedProject project={featured} />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {rest.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i + 1} />
        ))}
      </div>
    </section>
  );
}
