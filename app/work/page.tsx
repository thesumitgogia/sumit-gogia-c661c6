import type { Metadata } from "next";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Work — Sumit Gogia",
  description:
    "Work by Sumit Gogia — part of Sumit Gogia. Get in touch at hello@sumitgogia.app."};

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main" className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)]">
        <div className="space-y-8">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            /work
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Work
          </h1>
          <div className="h-px w-full bg-foreground/90" aria-hidden="true" />
          <p className="max-w-2xl font-body text-base leading-relaxed text-foreground sm:text-lg">
            Work. This page is part of Sumit Gogia.
          </p>
          <p className="max-w-2xl font-body text-base leading-relaxed text-muted-foreground sm:text-lg">
            Get in touch at{" "}
            <a
              href="mailto:hello@sumitgogia.app"
              className="text-tertiary underline decoration-tertiary/40 underline-offset-4 transition-colors hover:decoration-tertiary"
            >
              hello@sumitgogia.app
            </a>
            .
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}