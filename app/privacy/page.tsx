import type { Metadata } from "next";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Privacy — Sumit Gogia",
  description:
    "How Sumit Gogia handles your data. Plain language, no third-party trackers, full export and delete on request.",
  openGraph: {
    title: "Privacy — Sumit Gogia",
    description:
      "How Sumit Gogia handles your data. Plain language, no third-party trackers, full export and delete on request.",
    type: "website"},
  twitter: {
    card: "summary_large_image",
    title: "Privacy — Sumit Gogia",
    description:
      "How Sumit Gogia handles your data. No third-party trackers, full export and delete on request."}};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main" className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)]">
        <div className="space-y-16">
          {/* Page header — mirrors the landing's mono-eyebrow + display headline + hairline-rule signature */}
          <header className="space-y-4 border-b border-border pb-10">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Legal · Privacy
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Privacy<span className="text-primary">.</span>
            </h1>
            <p className="max-w-2xl font-body text-base leading-relaxed text-muted-foreground">
              How we handle your data. The short version: nothing leaves the stack we control, nothing is sold, and you can take it all with you.
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Last updated · 2026
            </p>
          </header>

          {/* Sections — same typographic system as the landing: mono kicker, display subhead, body copy in muted-foreground */}
          <section className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              §01
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
              What we collect
            </h2>
            <p className="max-w-2xl font-body text-base leading-relaxed text-muted-foreground">
              <span className="font-display font-semibold text-foreground">Sumit Gogia</span> stores only what&rsquo;s required to operate your account: your email address, a hashed password, and the entries you create. We don&rsquo;t run third-party analytics in the browser and we don&rsquo;t sell data.
            </p>
          </section>

          <section className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              §02
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
              Where it lives
            </h2>
            <p className="max-w-2xl font-body text-base leading-relaxed text-muted-foreground">
              Account data sits in a managed Turso (libSQL) database; the app runs on Vercel. Backups are retained for 30 days. Stock imagery on the marketing site is sourced from Pexels and served from this domain.
            </p>
          </section>

          <section className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              §03
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
              Your rights
            </h2>
            <p className="max-w-2xl font-body text-base leading-relaxed text-muted-foreground">
              Email{" "}
              <a
                href="mailto:hello@sumitgogia.app"
                className="font-mono text-foreground underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-primary"
              >
                hello@sumitgogia.app
              </a>{" "}
              to export your data or delete your account. We&rsquo;ll act within 14 days.
            </p>
          </section>

          <section className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              §04
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
              Cookies
            </h2>
            <p className="max-w-2xl font-body text-base leading-relaxed text-muted-foreground">
              A single session cookie is used to keep you signed in. No tracking cookies, no third-party trackers.
            </p>
          </section>

          <section className="space-y-4 border-t border-border pt-10">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              §05
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
              Changes
            </h2>
            <p className="max-w-2xl font-body text-base leading-relaxed text-muted-foreground">
              If the policy changes materially, we&rsquo;ll surface a notice in the app before the new policy takes effect.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}