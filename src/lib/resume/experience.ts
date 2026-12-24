/** A job from the résumé. Months are "YYYY-MM"; `to` is null for the current job. */
export type Job = { title: string; company: string; from: string; to: string | null };

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Months since year 0, so two dates can be subtracted. */
const monthNumber = (yearMonth: string) => {
  const [year, month] = yearMonth.split("-").map(Number);
  return year * 12 + month - 1;
};
const label = (n: number) => `${MONTHS[n % 12]} ${Math.floor(n / 12)}`;

/** "2 years 4 months", "1 year", "10 months". */
export function formatDuration(months: number): string {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const part = (n: number, unit: string) => (n ? `${n} ${unit}${n === 1 ? "" : "s"}` : "");
  return [part(years, "year"), part(rest, "month")].filter(Boolean).join(" ") || "less than a month";
}

/**
 * Exact durations, worked out in code because language models miscount dates. Counted like LinkedIn: the start
 * and end months both count. The total counts each calendar month once, so a month shared by two jobs (one job
 * ends and the next starts) is not counted twice, and gaps between jobs are left out.
 */
export function describeExperience(jobs: Job[], today = new Date()): string {
  const now = today.getUTCFullYear() * 12 + today.getUTCMonth();
  const worked = new Set<number>();

  const lines = jobs.map((job) => {
    const start = monthNumber(job.from);
    const end = job.to ? monthNumber(job.to) : now;
    for (let m = start; m <= end; m++) worked.add(m);
    return `- ${job.title} at ${job.company}: ${formatDuration(end - start + 1)} (${label(start)} to ${job.to ? label(end) : "Present"})`;
  });

  const span = `${label(Math.min(...worked))} to ${jobs.some((job) => !job.to) ? "Present" : label(Math.max(...worked))}`;
  return [`Total professional experience: ${formatDuration(worked.size)} (${span})`, ...lines].join("\n");
}
