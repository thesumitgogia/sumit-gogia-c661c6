import Link from "next/link";
import { NumberTicker } from "@/components/registry/magicui/number-ticker";
import { BlurFade } from "@/components/registry/magicui/blur-fade";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative border-b border-[color:var(--design-rule)] bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 pb-20 pt-16 lg:px-10 lg:pb-32 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <BlurFade delay={0.05} duration={0.5}>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.34em] text-[color:var(--design-secondary)]">
                Portfolio · Bengaluru · Q4 2024
              </p>
            </BlurFade>
            <BlurFade delay={0.12} duration={0.6}>
              <h1
                id="hero-heading"
                className="mt-8 font-display text-[clamp(2.75rem,7vw,6.25rem)] font-bold leading-[0.94] tracking-[-0.035em] text-[color:var(--design-ink)]"
              >
                I build MEAN-stack systems and Agentic AI
                <span className="text-[color:var(--design-tertiary)]">.</span>
              </h1>
            </BlurFade>
            <BlurFade delay={0.22} duration={0.55}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-[color-mix(in_srgb,var(--design-ink)_75%,transparent)] sm:text-xl">
                Eight years shipping production Node. Three open-source PyTorch
                repos. I build systems that ship and models that learn.
              </p>
            </BlurFade>
            <BlurFade delay={0.32} duration={0.5}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Link
                  href="/app"
                  className="group relative inline-flex items-center justify-center overflow-hidden border border-[color:var(--design-ink)] bg-foreground px-6 py-3 font-mono text-[0.72rem] uppercase tracking-[0.22em] text-[color:var(--design-paper)] transition-colors hover:border-[color:var(--design-tertiary)] hover:bg-[color:var(--design-tertiary)]"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-0 bg-[conic-gradient(from_120deg,transparent_0deg,#DC2626_120deg,transparent_240deg)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span className="relative z-10">Open the work →</span>
                </Link>
                <Link
                  href="/app/about"
                  className="inline-flex items-center border border-[color:var(--design-rule)] bg-transparent px-5 py-3 font-mono text-[0.72rem] uppercase tracking-[0.22em] text-[color:var(--design-ink)] transition-colors hover:bg-foreground hover:text-[color:var(--design-paper)]"
                >
                  Read the brief
                </Link>
              </div>
            </BlurFade>
            <BlurFade delay={0.42} duration={0.5}>
              <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-[color:var(--design-rule)] pt-8 font-mono text-xs">
                <div>
                  <dt className="text-[color:var(--design-secondary)]">Stack</dt>
                  <dd className="mt-2 text-2xl tabular-nums text-[color:var(--design-ink)]">
                    MEAN
                  </dd>
                </div>
                <div>
                  <dt className="text-[color:var(--design-secondary)]">Years</dt>
                  <dd className="mt-2 text-2xl tabular-nums text-[color:var(--design-ink)]">
                    <NumberTicker value={8} delay={0.4} className="text-current"/>
                  </dd>
                </div>
                <div>
                  <dt className="text-[color:var(--design-secondary)]">OSS</dt>
                  <dd className="mt-2 text-2xl tabular-nums text-[color:var(--design-ink)]">
                    <NumberTicker value={3} delay={0.55} className="text-current"/>
                  </dd>
                </div>
              </dl>
            </BlurFade>
          </div>
          <BlurFade delay={0.3} duration={0.7}>
            <aside className="border border-[color:var(--design-rule)] p-6 lg:p-8">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.32em] text-[color:var(--design-secondary)]">
                Index
              </p>
              <ol className="mt-6 space-y-4 text-sm">
                {[
                  ["01", "Now statement", "What I'm shipping this quarter"],
                  ["02", "Tech I reach for", "The stack, named and dated"],
                  ["03", "Three recent builds", "Featured case studies"],
                  ["04", "Tools, mostly toys", "Mock widgets for stress-testing"],
                  ["05", "About + contact", "Bio, mailto, social"]].map(([n, title, sub]) => (
                  <li
                    key={n}
                    className="grid grid-cols-[2.25rem_1fr] gap-3 border-b border-[color:var(--design-rule)] pb-4 last:border-b-0 last:pb-0"
                  >
                    <span className="font-mono text-xs tabular-nums text-[color:var(--design-secondary)]">
                      {n}
                    </span>
                    <div>
                      <a
                        href={`#${n}`}
                        className="font-medium text-[color:var(--design-ink)] hover:text-[color:var(--design-tertiary)]"
                      >
                        {title}
                      </a>
                      <p className="mt-1 text-xs text-[color:var(--design-secondary)]">
                        {sub}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </aside>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
