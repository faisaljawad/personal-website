import type { Metadata } from "next";
import { CaseStudy } from "@/components/CaseStudy";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { projects } from "@/data/site";

const project = projects.find((p) => p.slug === "fantasy-stars")!;

export const metadata: Metadata = {
  title: "Fantasy Stars case study",
  description:
    "How I led the backend, admin back office, Azure setup and CI/CD for a multi-tenant fantasy sports app with 10,000+ daily active users.",
  alternates: { canonical: "/work/fantasy-stars" },
};

export default function FantasyStarsPage() {
  return (
    <>
      <Nav back />
      <main>
        <CaseStudy
          c={{
            project,
            eyebrow: "Case study 01 · Mobile gaming · Multi-tenant",
            titleMain: "Fantasy",
            titleAccent: "Stars",
            intro:
              "Build a dream team for your favourite sport. Players unlock as you play, train daily to boost their attributes, and can be bought, sold and traded with other managers.",
            meta: [
              { label: "Role", value: "Technical Lead" },
              { label: "Timeline", value: "Mar 2026 to present" },
              { label: "Company · Client", value: "Cynosoft · for zero2one" },
              { label: "Team", value: "6 engineers" },
            ],
            stats: [
              { value: "10k+", label: "daily active users" },
              { value: "3", label: "apps shipped by CI/CD: API, admin, web" },
              { value: "5 min", label: "SAS token lifetime, renewed by the backend" },
            ],
            owned: [
              "Backend API",
              "Admin back office",
              "Code review: backend, frontend, mobile",
              "Azure configuration and debugging",
              "Dev and production deployments",
              "Database management",
              "Requirement gathering",
              "Unit and API test scripts",
            ],
            built: [
              {
                title: "Dockerized local environment",
                detail: "Containers that run the whole multi-tenant stack on any machine, so new developers are productive on day one.",
              },
              {
                title: "GitHub Actions pipelines",
                detail: "One-click deployments of the backend, admin back office and the web build of the mobile apps to dev and production.",
              },
              { title: "Multi-language support", detail: "i18n across the platform so each tenant can serve players in their own language." },
              {
                title: "Automated API tests",
                detail: "Postman collections that validate every response shape, so a backend change can never crash the mobile apps.",
              },
              { title: "Team leadership", detail: "Led six engineers from requirement gathering through deployment and end-to-end testing." },
            ],
            challenges: [
              {
                title: "Multi-tenant deployments",
                problem: "Shipping the same code to several tenants, each with its own settings, made every release slow and error-prone.",
                solution: "GitHub Actions pipelines that build and deploy each app per environment, turning releases into a repeatable one-step process.",
              },
              {
                title: "Manual asset uploads",
                problem: "Game assets had to be uploaded to Azure by hand, which only engineers could do.",
                solution: "An upload screen in the admin back office, connected to Azure Storage, so the content team manages assets themselves.",
              },
              {
                title: "Leaked access tokens",
                problem: "A storage token copied from the browser network tab could be reused by anyone, indefinitely.",
                solution: "Short-lived SAS tokens that expire after 5 minutes and are issued fresh by the backend at runtime.",
              },
            ],
            next: { href: "/work/life-hub", name: "Life Hub" },
          }}
        />
      </main>
      <Footer />
    </>
  );
}
