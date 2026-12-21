import type { Metadata } from "next";
import { CaseStudy } from "@/components/CaseStudy";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { projects } from "@/data/site";

const project = projects.find((p) => p.slug === "life-hub")!;

export const metadata: Metadata = {
  title: "Life Hub case study",
  description:
    "An AI-powered learn-and-earn platform: RAG-generated quizzes and assignments, streaks, rewards and payouts through the Dash API.",
  alternates: { canonical: "/work/life-hub" },
};

export default function LifeHubPage() {
  return (
    <>
      <Nav back />
      <main>
        <CaseStudy
          c={{
            project,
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
          }}
        />
      </main>
      <Footer />
    </>
  );
}
