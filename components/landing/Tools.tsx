import Link from "next/link";
import { BorderBeam } from "@/components/registry/magicui/border-beam";
import { BlurFade } from "@/components/registry/magicui/blur-fade";

const TOOLS: { slug: string; name: string; desc: string; status: string }[] = [
  {
    slug: "fx-simulator",
    name: "FxSimulator.",
    desc: "A toy FX rate simulator for stress-testing pricing logic. Pick a base, a quote, a volatility curve. Watch the spread over a thousand ticks.",
    status: "Ready"},
  {
    slug: "market-intelligence",
    name: "MarketIntelligence.",
    desc: "A scrape-and-summarize widget for a watchlist of ticker pages. Runs locally, no live API. Useful for testing how an agent digests HTML.",
    status: "Beta"},
  {
    slug: "job-directory",
    name: "JobDirectory.",
    desc: "A static directory of hiring posts I track. Filters by stack, location, visa policy. Mostly for me, occasionally for friends.",
    status: "Live"}];

export function Tools() {
  return (
    <section
      id="04"
      aria-labelledby="tools-heading"
      className="relative border-b border-[color:var(--design-rule)] bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-20 lg:px-10 lg:py-28">
        <BlurFade inView inViewMargin="-10%">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.34em] text-[color:var(--design-secondary)]">
            04 / Tools
          </p>
        </BlurFade>
        <BlurFade inView inViewMargin="-10%" delay={0.06}>
          <h2
            id="tools-heading"
            className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-[color:var(--design-ink)] sm:text-5xl"
          >
            Tools, mostly toys.
          </h2>
        </BlurFade>
        <BlurFade inView inViewMargin="-10%" delay={0.12}>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[color-mix(in_srgb,var(--design-ink)_70%,transparent)]">
            Three widgets built to test an idea, then kept around. No live API
            calls. The data is seeded; the code is on GitHub.
          </p>
        </BlurFade>

        <div className="mt-14 grid gap-px bg-[color:var(--design-rule)] md:grid-cols-3">
          {TOOLS.map((t, i) => (
            <BlurFade
              key={t.slug}
              inView
              inViewMargin="-10%"
              delay={0.08 + i * 0.08}
            >
              <article className="group relative flex h-full flex-col bg-background p-7 lg:p-8">
                <BorderBeam
                  size={48}
                  duration={6}
                  colorFrom="#DC2626"
                  colorTo="#0A0A0A"
                />
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-[color:var(--design-secondary)]">
                    {t.status}
                  </span>
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-[color:var(--design-secondary)]">
                    {String(i + 1).padStart(2, "0")} / 03
                  </span>
                </div>
                <h3 className="mt-10 font-display text-2xl font-bold leading-[1.1] tracking-[-0.015em] text-[color:var(--design-ink)] sm:text-[1.65rem]">
                  {t.name}
                </h3>
                <p className="mt-4 grow text-sm leading-relaxed text-[color-mix(in_srgb,var(--design-ink)_70%,transparent)]">
                  {t.desc}
                </p>
                <Link
                  href={`/app/tools/${t.slug}`}
                  className="mt-8 inline-flex items-center font-mono text-[0.72rem] uppercase tracking-[0.24em] text-[color:var(--design-ink)] hover:text-[color:var(--design-tertiary)]"
                >
                  Try it →
                </Link>
              </article>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
