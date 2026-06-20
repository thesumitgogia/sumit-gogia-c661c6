import type { Metadata } from "next";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Contact — Sumit Gogia",
  description:
    "Get in touch with Sumit Gogia. Email is the best way to reach the team — every message gets a reply within 1–2 business days.",
  openGraph: {
    title: "Contact — Sumit Gogia",
    description:
      "Email is the best way to reach the team. Every message gets a reply within 1–2 business days.",
    type: "website"},
  twitter: {
    card: "summary_large_image",
    title: "Contact — Sumit Gogia",
    description:
      "Get in touch. Every message gets a reply within 1–2 business days."}};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main">
        <section className="border-b border-border">
          <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)]">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Contact
            </p>
            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight md:text-5xl">
              Get in touch<span className="text-primary">.</span>
            </h1>
            <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-muted-foreground">
              The best way to reach the team is email. We read every message and
              reply within 1–2 business days.
            </p>
            <a
              href="mailto:hello@sumitgogia.app"
              className="mt-10 inline-flex items-center gap-3 border border-foreground bg-foreground px-6 py-3 font-mono text-sm uppercase tracking-[0.2em] text-background transition-colors hover:bg-primary hover:border-primary hover:text-primary-foreground"
            >
              hello@sumitgogia.app
              <span aria-hidden>→</span>
            </a>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)]">
            <div className="grid gap-12 md:grid-cols-[1fr_2fr] md:gap-16">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  What to include
                </p>
                <h2 className="mt-4 font-display text-2xl font-bold tracking-tight md:text-3xl">
                  A few details make it easier to help.
                </h2>
                <p className="mt-4 font-body text-sm leading-relaxed text-muted-foreground">
                  The more concrete the message, the faster we can respond with
                  something useful.
                </p>
              </div>

              <ul className="grid gap-px bg-border sm:grid-cols-2">
                {[
                  {
                    n: "01",
                    title: "What you were trying to do",
                    body: "The goal, the feature, the experiment — whatever you were aiming for."},
                  {
                    n: "02",
                    title: "What happened instead",
                    body: "The actual behavior, the error message, the surprising output."},
                  {
                    n: "03",
                    title: "Browser + OS",
                    body: "Useful when it's a bug. Safari on iOS behaves very differently from Firefox on Linux."},
                  {
                    n: "04",
                    title: "A screenshot if you have one",
                    body: "Optional, but a single image often replaces a paragraph of description."}].map((item) => (
                  <li
                    key={item.n}
                    className="flex flex-col gap-3 bg-card p-8"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
                      {item.n}
                    </span>
                    <h3 className="font-display text-lg font-semibold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)]">
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Reply window
                </p>
                <p className="mt-4 font-display text-2xl font-bold tracking-tight md:text-3xl">
                  1–2 business days<span className="text-primary">.</span>
                </p>
                <p className="mt-3 max-w-md font-body text-sm leading-relaxed text-muted-foreground">
                  Every message is read by a human. If something is urgent,
                  mention it in the subject line.
                </p>
              </div>
              <a
                href="mailto:hello@sumitgogia.app"
                className="inline-flex items-center gap-3 border border-border px-6 py-3 font-mono text-xs uppercase tracking-[0.3em] text-foreground transition-colors hover:border-foreground"
              >
                Write a message
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}