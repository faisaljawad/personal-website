import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { ChatWidget } from "@/components/ChatWidget";
import { WhatsAppFab } from "@/components/Footer";
import { profile, siteUrl } from "@/data/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: ["500", "700", "800"] });
const instrument = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: "italic" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["400", "500"] });

const title = `${profile.name} · ${profile.role}`;
const description =
  "Full stack engineer building scalable web platforms, mobile backends and AI products with Next.js, NestJS, React, Node.js and Azure. Message me on WhatsApp or email.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s · ${profile.name}` },
  description,
  keywords: ["Faisal Jawad", "Full Stack Engineer", "Next.js", "NestJS", "React", "Node.js", "RAG", "Lahore"],
  authors: [{ name: profile.name, url: siteUrl }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: siteUrl, siteName: profile.name, title, description },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#07080b" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bricolage.variable} ${instrument.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden font-sans">
        {children}
        <WhatsAppFab />
        <ChatWidget />
        <Analytics />
      </body>
    </html>
  );
}
