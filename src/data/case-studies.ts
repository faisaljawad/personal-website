import { projects, type Project } from "./site";

/** The case study pages under /work. The chatbot's index reads this file too. */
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

const projectBySlug = (slug: string) => {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`No project "${slug}" in src/data/site.ts`);
  return project;
};

export const fantasyStars: CaseStudyContent = {
  project: projectBySlug("fantasy-stars"),
  eyebrow: "Case study 01 · Mobile gaming · Multi-tenant",
  titleMain: "Fantasy",
  titleAccent: "Stars",
  intro:
    "Build a dream team for your favourite sport. Players unlock as you play, train daily to boost their attributes, and can be bought, sold and traded with other managers.",
  meta: [
    { label: "Role", value: "Technical Lead" },
    { label: "Timeline", value: "Mar 2026 to Present" },
    { label: "Company · Client", value: "Cynosoft · for zero2one" },
    { label: "Team", value: "6 Engineers" },
  ],
  stats: [
    { value: "10k+", label: "Daily Active Users" },
    { value: "3", label: "Apps shipped by CI/CD: API, admin, web" },
    { value: "5 min", label: "SAS Token Lifetime, renewed by the backend" },
  ],
  owned: [
    "Requirement Gathering",
    "Backend API",
    "Admin Back Office",
    "Code Review: Backend, Frontend, Mobile",
    "Azure Configuration and Debugging",
    "Development and Production deployments",
    "Database Management",
    "Unit and API test scripts",
  ],
  built: [
    {
      title: "Dockerized Local Development environment",
      detail: "Containers that run the whole multi-tenant stack on any machine, so new developers are productive on day one.",
    },
    {
      title: "GitHub Actions Pipelines",
      detail: "One-click deployments of the backend, admin back office and the web build of the mobile apps to dev and production.",
    },
    { title: "Multi-language Support", detail: "i18n across the platform so each tenant can serve players in their own language." },
    {
      title: "Automated API Tests",
      detail: "Postman collections that validate every response shape, so a backend change can never crash the mobile apps.",
    },
    { title: "Team Leadership", detail: "Led six engineers from requirement gathering through deployment and end-to-end testing." },
  ],
  challenges: [
    {
      title: "Multi-tenant Deployments",
      problem: "Shipping the same code to several tenants, each with its own settings, made every release slow and error-prone.",
      solution: "GitHub Actions pipelines that build and deploy each app per environment, turning releases into a repeatable one-step process.",
    },
    {
      title: "Manual Asset Uploads",
      problem: "Game assets had to be uploaded to Azure by hand, which only engineers could do.",
      solution: "An upload screen in the admin back office, connected to Azure Storage, so the content team manages assets themselves.",
    },
    {
      title: "Leaked Access Tokens",
      problem: "A storage token copied from the browser network tab could be reused by anyone, indefinitely.",
      solution: "Short-lived SAS tokens that expire after 5 minutes and are issued fresh by the backend at runtime.",
    },
  ],
  next: { href: "/work/life-hub", name: "Life Hub" },
};

export const lifeHub: CaseStudyContent = {
  project: projectBySlug("life-hub"),
  eyebrow: "Case study 02 · EdTech · AI",
  titleMain: "Life",
  titleAccent: "Hub",
  intro:
    "An AI-powered learning platform for kids. Quizzes and assignments are generated with RAG over vector embeddings, every attempt is marked against clear criteria, and learners earn rewards they can withdraw to their Life Hub card.",
  meta: [
    { label: "Role", value: "Full Stack Developer" },
    { label: "Product", value: "Learn-and-earn Platform" },
    { label: "AI", value: "LLM + RAG, Vector Embeddings" },
    { label: "Payments", value: "Dash API Card Withdrawals" },
  ],
  built: [
    {
      title: "AI quiz and assignment generation",
      detail: "Retrieval-augmented generation over vector database embeddings to create quizzes and assignments grounded in the learning material.",
    },
    {
      title: "Marking criteria",
      detail: "Every quiz and assignment carries its own marking criteria, so attempts are scored consistently.",
    },
    { title: "Winning streaks", detail: "Streak tracking that keeps learners coming back and feeds into their rewards." },
    { title: "Rewards engine", detail: "Rewards calculated from each learner's results and streaks against the marking criteria." },
    {
      title: "Dash API payouts",
      detail: "Integration with the Dash API so learners can withdraw their earnings through Life Hub designated cards.",
    },
  ],
  next: { href: "/work/fantasy-stars", name: "Fantasy Stars" },
};

export const caseStudies = [fantasyStars, lifeHub];
