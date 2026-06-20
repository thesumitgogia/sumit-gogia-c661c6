import type { Metadata } from "next";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Terms — Sumit Gogia",
  description:
    "The basic agreement for using Sumit Gogia. Provided as-is, with no warranty, governed by these terms.",
  openGraph: {
    title: "Terms — Sumit Gogia",
    description:
      "The basic agreement for using Sumit Gogia.",
    type: "website"},
  twitter: {
    card: "summary_large_image",
    title: "Terms — Sumit Gogia",
    description: "The basic agreement for using Sumit Gogia."}};

function Section({
  index,
  title,
  children}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-[var(--design-rule)] py-12 first:border-t-0 first:pt-0">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[120px_1fr] md:gap-12">
        <div className="flex items-start gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            {index}
          </span>
        </div>
        <div className="space-y-3">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {title}
          </h2>
          <div className="font-body text-base leading-relaxed text-muted-foreground">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main">
        <div className="mx-auto max-w-[var(--design-container)] px-6">
          {/* Page header — matches the landing's hairline + mono eyebrow rhythm */}
          <header className="py-[var(--design-section-y)]">
            <div className="mb-6 h-px w-full bg-foreground" />
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Terms of service
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground md:text-5xl lg:text-6xl">
              The basic agreement<span className="text-tertiary">.</span>
            </h1>
            <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-muted-foreground md:text-lg">
              The plain-English terms for using Sumit Gogia. No legal theater —
              just the rules of the road.
            </p>
            <p className="mt-8 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Last updated · 2026
            </p>
          </header>

          {/* Terms body */}
          <div className="pb-[var(--design-section-y)]">
            <Section index="01" title="Use">
              <p>
                Sumit Gogia is provided as-is. You can use it for personal or
                commercial work. Don&apos;t abuse the service — no automated
                scraping, no attempting to break the system, no using it to
                harm others.
              </p>
            </Section>

            <Section index="02" title="Account">
              <p>
                You&apos;re responsible for activity under your account. Keep
                your password private. If you suspect unauthorized access, sign
                out and email us.
              </p>
            </Section>

            <Section index="03" title="Content">
              <p>
                You own the entries and data you create. By using the service
                you give us permission to store and serve your data back to
                you.
              </p>
            </Section>

            <Section index="04" title="Termination">
              <p>
                You can delete your account at any time. We may suspend
                accounts that violate these terms.
              </p>
            </Section>

            <Section index="05" title="No warranty">
              <p>
                The service is provided{" "}
                <span className="font-mono">&quot;as is&quot;</span> without
                warranty of any kind. To the maximum extent permitted by law,
                we&apos;re not liable for indirect damages.
              </p>
            </Section>

            <Section index="06" title="Contact">
              <p>
                Questions?{" "}
                <a
                  href="mailto:hello@sumitgogia.app"
                  className="text-foreground underline decoration-tertiary decoration-2 underline-offset-4 transition-colors hover:text-tertiary"
                >
                  hello@sumitgogia.app
                </a>
              </p>
            </Section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}