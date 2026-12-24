import { caseStudies, type CaseStudyContent } from "@/data/case-studies";
import { projects, recommendations, toolkit, type Architecture, type Project } from "@/data/site";
import type { Passage } from "./passages";

const stats = (list: { value: string; label: string }[] = []) => list.map((s) => `${s.value} ${s.label}`).join("; ");
const sentences = (parts: (string | false | undefined)[]) =>
  parts
    .filter((part): part is string => Boolean(part))
    .map((part) => (/[.!?]$/.test(part) ? part : `${part}.`))
    .join(" ");

const describeArchitecture = ({ top, hub, bottom }: Architecture) =>
  [...top, hub, ...bottom].map((node) => `${node.title} (${node.detail})`).join("; ");

function projectPassages(project: Project): Passage[] {
  const section = `Portfolio website project: ${project.name}`;
  const passages: Passage[] = [
    {
      id: `project-${project.slug}`,
      section,
      text: sentences([
        project.category,
        project.summary,
        project.tags && `Built with ${project.tags.join(", ")}`,
        stats(project.stats),
        project.url && `Website: ${project.url}`,
        project.caseStudy && "This website has a full case study page about it",
      ]),
    },
  ];
  if (project.architecture) {
    passages.push({
      id: `project-${project.slug}-architecture`,
      section: `${section}, architecture`,
      text: sentences([describeArchitecture(project.architecture)]),
    });
  }
  return passages;
}

function caseStudyPassages(study: CaseStudyContent): Passage[] {
  const id = `case-${study.project.slug}`;
  const section = `Case study: ${study.project.name}`;
  return [
    {
      id,
      section,
      text: sentences([study.intro, study.meta.map((m) => `${m.label}: ${m.value}`).join("; "), stats(study.stats)]),
    },
    ...(study.owned
      ? [{ id: `${id}-owned`, section: `${section}, what Faisal owned`, text: sentences([study.owned.join("; ")]) }]
      : []),
    ...(study.built ?? []).map((b, i) => ({
      id: `${id}-built-${i + 1}`,
      section: `${section}, what Faisal built`,
      text: `${b.title}: ${b.detail}`,
    })),
    ...(study.challenges ?? []).map((c, i) => ({
      id: `${id}-challenge-${i + 1}`,
      section: `${section}, hard problem solved`,
      text: `${c.title}. Problem: ${c.problem} Solution: ${c.solution}`,
    })),
  ];
}

/** The website's own content, read from the same data files as the pages, so the two cannot drift apart. */
export function sitePassages(): Passage[] {
  return [
    {
      id: "projects",
      section: "Products Faisal has shipped (all projects on his portfolio website)",
      text: sentences([projects.map((p) => `${p.name} (${p.category})`).join("; ")]),
      always: true,
    },
    { id: "toolkit", section: "Skills shown on this website", text: sentences([toolkit.join(", ")]) },
    ...projects.flatMap(projectPassages),
    ...caseStudies.flatMap(caseStudyPassages),
    {
      id: "recommendations",
      section: "Who recommends Faisal on LinkedIn",
      text: sentences([recommendations.map((r) => `${r.name}, ${r.title} (${r.relationship})`).join("; ")]),
    },
    ...recommendations.map((r, i) => ({
      id: `recommendation-${i + 1}`,
      section: `LinkedIn recommendation written by ${r.name}, ${r.title} (${r.relationship}, ${r.date})`,
      text: r.quote.join(" "),
    })),
  ];
}
