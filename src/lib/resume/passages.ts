import type { Job } from "./experience";

export type Passage = {
  id: string;
  section: string;
  text: string;
  /** Sent with every question, so that questions about the whole career can always be answered. */
  always?: boolean;
  /** On the career passage only: each job's dates, so durations can be worked out on the day of the question. */
  jobs?: Job[];
};

const SECTIONS = ["PROFESSIONAL SUMMARY", "TECHNICAL SKILLS", "PROFESSIONAL EXPERIENCE", "EDUCATION"];
const JOB_DATES = /\s*(\d{2}\/\d{4})\s*[–-]\s*(\d{2}\/\d{4}|Present)$/;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "03/2026" becomes "2026-03". */
const yearMonth = (date: string) => date.split("/").reverse().join("-");

const readableDate = (date: string) => {
  const [month, year] = date.split("/");
  return year ? `${MONTHS[Number(month) - 1]} ${year}` : date;
};

/** Joins lines that the PDF wrapped. A line ending in a hyphen continues the same word ("multi-" + "tenant"). */
const joinLines = (lines: string[]) =>
  lines.reduce((text, line) => (text === "" ? line : text.endsWith("-") ? text + line : `${text} ${line}`), "");

/** Starts a new group at every line that matches `isStart`. */
function group(lines: string[], isStart: (line: string) => boolean): string[][] {
  const groups: string[][] = [];
  for (const line of lines) {
    if (isStart(line) || groups.length === 0) groups.push([line]);
    else groups[groups.length - 1].push(line);
  }
  return groups;
}

/**
 * Splits the text of the résumé PDF into passages: one per skill group and one per job. A job keeps all its
 * achievements together, so "what did he do at X?" always gets the full list.
 */
export function splitResume(rawText: string): Passage[] {
  const lines = rawText
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  const starts = SECTIONS.map((name) => {
    const index = lines.indexOf(name);
    if (index === -1) throw new Error(`The résumé has no "${name}" heading. Update src/lib/resume/passages.ts to match it.`);
    return index;
  });
  if (starts.some((start, i) => i > 0 && start < starts[i - 1])) {
    throw new Error("The résumé's sections are in a new order. Update SECTIONS in src/lib/resume/passages.ts.");
  }
  const [summary, skills, experience, education] = starts.map((start, i) => lines.slice(start + 1, starts[i + 1]));

  const passages: Passage[] = [
    { id: "contact", section: "Contact", text: lines.slice(0, starts[0]).join(" | "), always: true },
    { id: "summary", section: "Professional summary", text: joinLines(summary) },
  ];

  group(skills, (line) => /^[A-Z][\w ]+: /.test(line)).forEach((skill, i) =>
    passages.push({ id: `skills-${i + 1}`, section: "Technical skills", text: joinLines(skill) }),
  );

  const jobs = group(experience, (line) => JOB_DATES.test(line));
  const career: string[] = [];
  const careerJobs: Job[] = [];
  jobs.forEach(([heading, company, ...bullets], j) => {
    const dates = heading.match(JOB_DATES);
    if (!dates || !company || bullets.length === 0) throw new Error(`Could not read this job in the résumé: "${heading}"`);
    const [title, place] = heading.replace(JOB_DATES, "").split(" | ");
    const period = `${readableDate(dates[1])} to ${readableDate(dates[2])}`;
    career.push(`${title} at ${company}, ${period}${place ? ` (${place})` : ""}`);
    careerJobs.push({ title, company, from: yearMonth(dates[1]), to: dates[2] === "Present" ? null : yearMonth(dates[2]) });
    const achievements = group(bullets, (line) => line.startsWith("•")).map((bullet) => joinLines(bullet).replace(/^•\s*/, ""));
    passages.push({
      id: `job-${j + 1}`,
      section: `${title} at ${company}, ${period}`,
      text: achievements.map((a) => `- ${a}`).join("\n"),
    });
  });

  passages.push(
    { id: "career", section: "Career history, newest first", text: career.join("; "), always: true, jobs: careerJobs },
    { id: "education", section: "Education", text: education.join(", "), always: true },
  );
  return passages;
}
