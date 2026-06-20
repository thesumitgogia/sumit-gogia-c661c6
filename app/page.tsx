import type { Metadata } from "next";
import { Hero } from "@/components/landing/Hero";
import { Header } from "@/components/landing/Header";
import { NowStatement } from "@/components/landing/NowStatement";
import { SkillsMatrix } from "@/components/landing/SkillsMatrix";
import { FeaturedWork } from "@/components/landing/FeaturedWork";
import { Tools } from "@/components/landing/Tools";
import { AboutContact } from "@/components/landing/AboutContact";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Sumit Gogia — MEAN-stack craft, Agentic AI",
  description:
    "Eight years shipping production Node. Three open-source PyTorch repos. A portfolio of systems that ship and models that learn.",
  openGraph: {
    title: "Sumit Gogia — MEAN-stack craft, Agentic AI",
    description:
      "Eight years shipping production Node. Three open-source PyTorch repos. A portfolio of systems that ship and models that learn.",
    type: "website"},
  twitter: {
    card: "summary_large_image",
    title: "Sumit Gogia — MEAN-stack craft, Agentic AI",
    description:
      "Eight years shipping production Node. Three open-source PyTorch repos."}};

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main">
        <Hero />
        <NowStatement />
        <SkillsMatrix />
        <FeaturedWork />
        <Tools />
        <AboutContact />
      </main>
      <Footer />
    </div>
  );
}
