import type { Metadata } from "next";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Tools — Sumit Gogia",
  description:
    "The tools page of Sumit Gogia. A page that is part of the Sumit Gogia portfolio.",
  openGraph: {
    title: "Tools — Sumit Gogia",
    description:
      "The tools page of Sumit Gogia. A page that is part of the Sumit Gogia portfolio.",
    type: "website"},
  twitter: {
    card: "summary_large_image",
    title: "Tools — Sumit Gogia",
    description:
      "The tools page of Sumit Gogia. A page that is part of the Sumit Gogia portfolio."}};

export default function ToolsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main">
        <section className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)]">
          <div className="space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Tools
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
              Tools.
            </h1>
            <div className="h-px w-full bg-border border-border" />
            <p className="max-w-prose text-base leading-relaxed text-muted-foreground md:text-lg">
              This page is part of Sumit Gogia. Get in touch at{" "}
              <a
                href="mailto:hello@sumitgogia.app"
                className="text-foreground underline decoration-[hsl(var(--primary))] underline-offset-4 transition-colors hover:text-[hsl(var(--primary))]"
              >
                hello@sumitgogia.app
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}