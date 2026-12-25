import type { Metadata } from "next";
import { CaseStudy } from "@/components/CaseStudy";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { fantasyStars } from "@/data/case-studies";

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
        <CaseStudy c={fantasyStars} />
      </main>
      <Footer />
    </>
  );
}
