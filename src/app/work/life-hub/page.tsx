import type { Metadata } from "next";
import { CaseStudy } from "@/components/CaseStudy";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { lifeHub } from "@/data/case-studies";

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
        <CaseStudy c={lifeHub} />
      </main>
      <Footer />
    </>
  );
}
