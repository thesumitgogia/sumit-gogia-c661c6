"use client";

import Link from "next/link";
import { BlurFade } from "@/components/registry/magicui/blur-fade";
import { BorderBeam } from "@/components/registry/magicui/border-beam";
import { HERO } from "@/lib/landing/dict";
import { cn } from "@/lib/utils";

/**
 * FinalCTA. Closes the page with one more terminal-prompt moment
 * before the footer. The BorderBeam gives the card a slow,
 * hairline-ruled ring of accent light moving around the perimeter -
 * the only "decorative" surface on the page, and it earns its keep
 * by closing the loop on the signature accent.
 */
export function FinalCTA() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative border-b border-border bg-card"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <BlurFade inView inViewMargin="-10%" delay={0.05}>
          <div className="relative overflow-hidden rounded-md border border-border bg-background p-8 sm:p-12">
            <BorderBeam
              size={120}
              duration={8}
              colorFrom="var(--design-accent)"
              colorTo="transparent"
              borderWidth={1}
            />
            <div className="grid items-end gap-8 sm:grid-cols-[1.4fr_1fr]">
              <div>
                <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
                  $ run --console
                </p>
                <h2
                  id="cta-heading"
                  className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-foreground text-balance"
                >
                  If you are evaluating the work, the surface to evaluate is the surface itself.
                </h2>
                <p className="mt-4 max-w-xl text-[14.5px] leading-7 text-muted-foreground">
                  Open the live console for the tools and demos. Or jump straight into a
                  featured project if the architecture is the only thing you came for.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:items-end">
                <Link
                  href={HERO?.primary?.href}
                  className={cn(
                    "group inline-flex items-center justify-center gap-2 rounded-md bg-[color:var(--design-accent)] px-5 py-3",
                    "font-mono text-[12px] tracking-[0.18em] text-[color:var(--design-accent-foreground)] uppercase",
                    "transition-colors hover:bg-foreground hover:text-background",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  )}
                >
                  {HERO?.primary?.label}
                  <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                    {"\u2192"}
                  </span>
                </Link>
                <Link
                  href={HERO?.secondary?.href}
                  className={cn(
                    "inline-flex items-center justify-center gap-2 rounded-md border border-border bg-transparent px-5 py-3",
                    "font-mono text-[12px] tracking-[0.18em] text-foreground uppercase",
                    "transition-colors hover:border-foreground hover:bg-foreground hover:text-background",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  )}
                >
                  {HERO?.secondary?.label}
                </Link>
              </div>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
