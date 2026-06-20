import type { Metadata } from "next";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "About — Sumit Gogia",
  description:
    "Why Sumit Gogia exists. Built and maintained by a small team that cares about the details — simple, sharp, and fast.",
  openGraph: {
    title: "About — Sumit Gogia",
    description:
      "Why Sumit Gogia exists. Built and maintained by a small team that cares about the details — simple, sharp, and fast.",
    type: "website"},
  twitter: {
    card: "summary_large_image",
    title: "About — Sumit Gogia",
    description:
      "Why Sumit Gogia exists. Built and maintained by a small team that cares about the details — simple, sharp, and fast."}};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main">
        <section className="border-b border-[var(--design-rule)]">
          <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)]">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--design-muted)]">
              About
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[1.05] text-[var(--design-ink)]">
              A small tool that stuck around.
            </h1>
            <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-[var(--design-muted)]">
              Why this exists. Built and maintained by a small team that cares
              about the details.
            </p>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)]">
            <div className="grid gap-[var(--design-xl)] lg:grid-cols-12">
              <aside className="lg:col-span-3">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--design-muted)]">
                  01 — Origin
                </p>
              </aside>
              <div className="lg:col-span-9">
                <p className="font-body text-lg leading-relaxed text-[var(--design-ink)]">
                  Sumit Gogia started as a small tool to make a daily ritual
                  easier — and stuck around because the people using it kept
                  finding new ways to bend it to their craft. It&apos;s built
                  and maintained by a small team that cares about the details.
                </p>
                <p className="mt-[var(--design-md)] font-body text-lg leading-relaxed text-[var(--design-ink)]">
                  Simple, sharp, and fast — no analytics dashboards we
                  don&apos;t need, no five-step onboarding, no pop-ups asking
                  you to subscribe. If something feels off, tell us. We read
                  every email at{" "}
                  <a
                    href="mailto:hello@sumitgogia.app"
                    className="border-b border-[var(--design-ink)] pb-0.5 text-[var(--design-ink)] transition-colors hover:border-[var(--design-tertiary)] hover:text-[var(--design-tertiary)]"
                  >
                    hello@sumitgogia.app
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="mt-[var(--design-3xl)] grid gap-[var(--design-lg)] sm:grid-cols-3">
              <div className="rounded-[var(--design-radius-lg,16px)] border border-[var(--design-rule)] bg-[var(--design-surface)] p-[var(--design-lg)]">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--design-muted)]">
                  Principles
                </p>
                <p className="mt-3 font-display text-xl font-semibold text-[var(--design-ink)]">
                  Simple.
                </p>
                <p className="mt-2 font-body text-sm leading-relaxed text-[var(--design-muted)]">
                  No five-step onboarding. No dashboards we don&apos;t need.
                </p>
              </div>
              <div className="rounded-[var(--design-radius-lg,16px)] border border-[var(--design-rule)] bg-[var(--design-surface)] p-[var(--design-lg)]">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--design-muted)]">
                  Craft
                </p>
                <p className="mt-3 font-display text-xl font-semibold text-[var(--design-ink)]">
                  Sharp.
                </p>
                <p className="mt-2 font-body text-sm leading-relaxed text-[var(--design-muted)]">
                  A small team that cares about the details — and reads every
                  email.
                </p>
              </div>
              <div className="rounded-[var(--design-radius-lg,16px)] border border-[var(--design-rule)] bg-[var(--design-surface)] p-[var(--design-lg)]">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--design-muted)]">
                  Promise
                </p>
                <p className="mt-3 font-display text-xl font-semibold text-[var(--design-ink)]">
                  Fast.
                </p>
                <p className="mt-2 font-body text-sm leading-relaxed text-[var(--design-muted)]">
                  Built to disappear into the daily ritual it was made for.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}