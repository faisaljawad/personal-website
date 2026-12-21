export const profile = {
  name: "Faisal Jawad",
  initials: "FJ",
  role: "Principal Full Stack Engineer",
  location: "Lahore, Pakistan",
  timezone: "UTC+5",
  currentCompany: "Cynosoft Technologies",
  email: "faisaljawad1@gmail.com",
  phoneDisplay: "+92 320 849 0008",
  whatsapp: "923208490008",
  linkedin: "https://linkedin.com/in/faisaljawad1",
  github: "https://github.com/faisaljawad",
  resume: "/resume/Faisal-Jawad-Resume.pdf",
  summary:
    "Principal Full Stack Engineer with 6+ years building web platforms, mobile backends and AI products with Next.js, NestJS, React and Node.js.",
};

export const whatsappLink = (text = "Hi Faisal, I found your portfolio and would like to talk about a project.") =>
  `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`;

// Public address used for share previews (WhatsApp, LinkedIn), the sitemap and robots.txt.
// NEXT_PUBLIC_SITE_URL wins (set it when you add a custom domain). Otherwise Vercel's
// production URL is used, which Vercel provides automatically at build time.
const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelProductionUrl ? `https://${vercelProductionUrl}` : "http://localhost:3000")
).replace(/\/$/, "");

export const techMarquee = [
  "Next.js",
  "NestJS",
  "React",
  "React Native",
  "Angular",
  "Node.js",
  "TypeScript",
  "PostgreSQL",
  "Azure",
  "AWS",
  "RAG",
];

export const toolkit = [
  "TypeScript",
  "React",
  "Next.js",
  "React Native",
  "Angular",
  "Node.js",
  "NestJS",
  "Laravel",
  "GraphQL",
  "WebSockets",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Redis",
  "Azure",
  "AWS",
  "Docker",
  "GitHub Actions",
];

export type DiagramNode = {
  title: string;
  detail: string;
  variant?: "default" | "hub" | "dashed";
};

/** A three-tier architecture: clients → hub (API) → services. */
export type Architecture = {
  caption: string;
  top: DiagramNode[];
  /** Index into `top` for nodes that connect sideways (dashed) instead of down to the hub. */
  sideLinked?: number;
  hub: DiagramNode;
  bottom: DiagramNode[];
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  url?: string;
  domain?: string;
  image?: string;
  caseStudy?: boolean;
  tags?: string[];
  stats?: { value: string; label: string }[];
  architecture?: Architecture;
};

const fantasyStarsArchitecture: Architecture = {
  caption: "Azure · GitHub Actions",
  top: [
    { title: "Mobile Apps", detail: "React Native · iOS and Android" },
    { title: "Analytics and Crashes", detail: "Google Tag Manager · Firebase Crashlytics", variant: "dashed" },
    { title: "Admin Back Office", detail: "Next.js" },
  ],
  sideLinked: 1,
  hub: {
    title: "REST API · Node.js + TypeScript",
    detail: "Multi-Tenant Auth · Players and Teams · Trading · Training · Cron Jobs · Invoice verification",
    variant: "hub",
  },
  bottom: [
    { title: "MySQL", detail: "Multi-Tenant Data" },
    { title: "Redis", detail: "Cache and Sessions" },
    { title: "Azure Blob", detail: "5-minute SAS Tokens" },
    { title: "Firebase FCM", detail: "Push Notifications" },
  ],
};

const lifeHubArchitecture: Architecture = {
  caption: "AI · RAG · payouts",
  top: [{ title: "Learner app", detail: "Kids take quizzes and assignments" }],
  hub: {
    title: "Life Hub API",
    detail: "Marking Criteria · Winning Streaks · Rewards Engine",
    variant: "hub",
  },
  bottom: [
    { title: "AI Generation", detail: "LLM + RAG quiz builder" },
    { title: "Vector Database", detail: "Embeddings for retrieval" },
    { title: "Dash API", detail: "Withdrawals to Life Hub cards" },
  ],
};

export const projects: Project[] = [
  {
    slug: "fantasy-stars",
    name: "Fantasy Stars",
    category: "Featured · Technical lead",
    summary:
      "A multi-tenant fantasy sports app: build a dream team, unlock and train players, and trade them with other managers. I led the backend, admin back office, Azure setup and deployments.",
    caseStudy: true,
    tags: ["React Native", "Node.js", "TypeScript", "Next.js", "MySQL", "Redis", "Azure", "Firebase"],
    stats: [
      { value: "10k+", label: "Daily active users" },
      { value: "6", label: "Engineers led" },
      { value: "2", label: "Pipelines, development + production" },
    ],
    architecture: fantasyStarsArchitecture,
  },
  {
    slug: "zone-healthy",
    name: "Zone Healthy",
    category: "Health and food",
    summary: "Meal-plan ordering and delivery for a chef-prepared meal service.",
    url: "https://www.zonehealthy.com",
    domain: "zonehealthy.com",
    image: "/images/zonehealthy.webp",
  },
  {
    slug: "life-hub",
    name: "Life Hub",
    category: "EdTech · AI",
    summary:
      "AI-generated quizzes and assignments for kids, with marking criteria, winning streaks and cash rewards paid out to Life Hub cards.",
    caseStudy: true,
    architecture: lifeHubArchitecture,
  },
  {
    slug: "visionet",
    name: "Visionet",
    category: "Enterprise",
    summary: "Corporate platform for a global IT services firm.",
    url: "https://www.visionet.com",
    domain: "visionet.com",
    image: "/images/visionet.webp",
  },
  {
    slug: "zero2one",
    name: "zero2one",
    category: "Agency",
    summary: "Site for a product and engineering agency that ships with client teams.",
    url: "https://www.zero2one.digital",
    domain: "zero2one.digital",
    image: "/images/zero2one.webp",
  },
];

export const experience = [
  {
    period: "Mar 2026 · Now",
    title: "Principal Full Stack Developer, Cynosoft Technologies",
    detail:
      "Multi-tenant AI platform with RAG, Azure infrastructure, CI/CD and mobile releases. Leads scoping and task allocation with clients.",
    current: true,
  },
  {
    period: "Dec 2023 · Mar 2026",
    title: "Full Stack Developer, Pioneer Logics",
    detail: "Halved API response times, built real-time WebSocket features, led the Angular 14 to 18 migration.",
  },
  {
    period: "Nov 2021 · Dec 2023",
    title: "Junior Consultant, Systems Limited",
    detail: "Data dashboards in Angular, Node.js APIs, SSR and SEO for client products.",
  },
  {
    period: "Sep 2020 · Nov 2021",
    title: "Software Engineer, Programmers Force",
    detail: "Laravel APIs, React modules and Socket.io real-time chat.",
  },
];

export type Recommendation = {
  name: string;
  /** Short version of the recommender's LinkedIn headline. */
  title: string;
  /** Relationship as LinkedIn states it. */
  relationship: string;
  date: string;
  /** One string per paragraph, transcribed verbatim from LinkedIn. */
  quote: string[];
  /** The recommender's LinkedIn profile, e.g. "https://www.linkedin.com/in/username". */
  profileUrl?: string;
};

export const recommendationsUrl = `${profile.linkedin}/details/recommendations/`;

export const recommendations: Recommendation[] = [
  {
    name: "Osama Mukhtar",
    title: "CEO at Cynosoft",
    relationship: "Managed Faisal directly",
    date: "Dec 2026",
    profileUrl: "",
    quote: [
      "Working with Faisal was an absolute pleasure. He is technically very sound and takes ownership of any project that he is working on.",
      "His leadership skills and team management skills are also very valuable. I would recommend Faisal to anyone who wants a reliable developer and a team lead.",
    ],
  },
  {
    name: "Jeremy Cormier",
    title: "Co-Founder · Mobile Product Teams",
    relationship: "Managed Faisal directly",
    date: "Dec 2026",
    profileUrl: "",
    quote: [
      "I really enjoyed my time working with Faisal. He's a talented full-stack engineer, but what I appreciated most about him was his character and approach to work. He's respectful, dependable, proactive and has a great ability to connect the dots and solve problems beyond what's directly in front of him.",
      "He's a genuine team player who isn't afraid to take the lead, takes ownership of his work and consistently shows up for the people around him. Just an all-around great person to work with and someone I'd happily work with again.",
    ],
  },
  {
    name: "Varun Mendiratta",
    title: "Co-Founder · Engineering Leadership",
    relationship: "Client",
    date: "Dec 2026",
    profileUrl: "",
    quote: [
      "I've worked with Faisal for a while now on our fantasy sports game, and he's one of those people you can hand pretty much anything to.",
      "He's a proper full stack developer and is comfortable working on any part of the product. He picks things up quickly, doesn't need much hand-holding, and always follows through.",
      "As our tech lead, he breaks down big pieces of work for the team, reviews code carefully, and makes sensible technical calls without overcomplicating things. People go to him when they're stuck, and he always makes time to help.",
      "What I value most is that he owns his work. If something goes wrong, he's the first one looking into it. He doesn't make excuses and just gets it sorted. He's also easy to work with and good to have around when things get busy.",
      "Any team would be lucky to have him. Happy to talk more if anyone wants a reference.",
    ],
  },
  {
    name: "Ddamulira Moses",
    title: "Operations & Engagement Team Lead · Associate Project Manager",
    relationship: "Worked with Faisal on the same team",
    date: "Mar 2026",
    profileUrl: "",
    quote: [
      "I had the opportunity to work closely with Faisal J during a time when I was transitioning from admin into project management and I can confidently say it was one of the most challenging yet rewarding learning experiences in my journey.",
      "Faisal is an exceptional engineer with a deep understanding of fullstack development, but his willingness to guide and support kept me sane. Even when I asked what felt like the simplest questions whether about Jira or technical workflows he always took the time to explain, direct, and ensure I was learning.",
      "Working with him pushed me to grow, think critically, and build confidence in a completely new space. While it wasn't always easy, it's an experience I would choose again without hesitation.",
      "Faisal, thank you for your patience and professionalism. Any team that you join is incredibly fortunate, you are truly a masterpiece of an engineer.",
      "Wishing you continued success 🎉",
    ],
  },
  {
    name: "Khalid Hayat",
    title: "Senior Consultant · Technical Lead & Solution Architect",
    relationship: "Senior to Faisal, didn't manage directly",
    date: "Mar 2026",
    profileUrl: "",
    quote: [
      "I had the pleasure of working with Faisal Jawad, and I highly recommend him as a skilled and dependable software developer.",
      "He consistently demonstrated strong technical abilities, delivering clean, efficient, and scalable code. His problem-solving skills and attention to detail enabled him to handle complex requirements with confidence and precision.",
      "Faisal Jawad is also a great team player—collaborative, supportive, and always willing to contribute beyond his responsibilities to ensure team success. His positive attitude and professionalism make him a valuable asset in any development team.",
      "I would gladly recommend him to any organization looking for a reliable and talented software developer.",
    ],
  },
  {
    name: "Daniyal Mughees",
    title: "Principal Consultant Development @ Systems Limited",
    relationship: "Worked with Faisal on the same team",
    date: "Oct 2024",
    profileUrl: "",
    quote: [
      "I highly recommend Faisal as an exceptional web developer. I had the pleasure of working with him on projects using Angular and Laravel, and his technical expertise truly stood out. His expertise in Angular enabled us to build dynamic user interfaces that enhanced the overall user experience, while his proficiency in Laravel ensured robust and scalable back-end solutions. He consistently delivered high-quality code and was a key contributor to creating seamless user experiences.",
      "He is not only skilled but also a great team player, always willing to share knowledge and support colleagues. I have no doubt he will excel in any future endeavors.",
    ],
  },
  {
    name: "Raja Hassan Fayyaz",
    title: "Head of Product at Programmers Force",
    relationship: "Faisal's teacher",
    date: "Jul 2023",
    profileUrl: "https://www.linkedin.com/in/rajahassan/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_recommendations_details%3Be7w1JroWReC7a6TeZa02%2FQ%3D%3D",
    quote: [
      "Faisal's talent for problem-solving, combined with his relentless work ethic, allowed him to consistently exceed project goals. His ability to quickly grasp complex concepts and technologies was astonishing, and he constantly sought opportunities for growth and improvement. Faisal's passion for software development was evident in every task he undertook.",
      "Not only is Faisal highly skilled in software engineering, but he also possesses excellent communication abilities. He effectively conveys his ideas, collaborates seamlessly with team members, and seeks valuable input from stakeholders. Faisal's positive attitude and professionalism were a breath of fresh air in our team environment.",
      "In summary, Faisal Jawad is an exceptional software engineer with enormous potential. His dedication, problem-solving skills, and commitment to excellence make him an ideal candidate for any software engineering role. I have no doubt that Faisal will continue to thrive and achieve great success in his future endeavors.",
      "I wholeheartedly recommend Faisal without reservation and believe he will be a valuable asset to any team or organization he joins.",
    ],
  },
  {
    name: "Khurram A.",
    title: "CEO/Co-Founder at Programmers Force",
    relationship: "Managed Faisal directly",
    date: "Apr 2022",
    profileUrl: "",
    quote: [
      "Faisal expertly filled the role of software developer for programmers force with the ability to handle multiple projects, He is well organized, diligent and a fast learner. As a good employee, Faisal earns my highest recommendations.",
    ],
  },
];
