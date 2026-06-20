"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { BlurFade } from "@/components/registry/magicui/blur-fade";
import { QUICKSTART } from "@/lib/landing/dict";
import { cn } from "@/lib/utils";

/**
 * Quickstart. Three command-style steps. Each step renders as a
 * left-bordered card with a numbered marker, a short body, and a
 * pseudo-shell prompt that is the actual link to the next step.
 */
export function Quickstart() {
  return (
    <section
      id="quickstart"
      aria-labelledby="quickstart-heading"
      className="relative border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <BlurFade inView inViewMargin="-10%" delay={0.05}>
          <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
            {QUICKSTART.kicker}
          </p>
        </BlurFade>
        <BlurFade inView inViewMargin="-10%" delay={0.1}>
          <h2
            id="quickstart-heading"
            className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-foreground"
          >
            {QUICKSTART.heading}
          </h2>
        </BlurFade>
        <BlurFade inView inViewMargin="-10%" delay={0.15}>
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-muted-foreground">
            {QUICKSTART.body}
          </p>
        </BlurFade>

        <ol className="mt-10 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3">
          {QUICKSTART.steps.map((step, i) => (
            <BlurFade
              key={step.n}
              inView
              inViewMargin="-10%"
              delay={0.1 + i * 0.08}
              className="h-full"
            >
              <motion.li
                whileHover={{ y: -2 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="group flex h-full flex-col bg-background p-6"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
                    step {step.n}
                  </span>
                  <span aria-hidden className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    {String(i + 1).padStart(2, "0")}/03
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.01em] text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {step.body}
                </p>
                <Link
                  href={step.href}
                  className={cn(
                    "mt-6 inline-flex items-center justify-between gap-2 rounded-md border border-border bg-card px-3 py-2",
                    "font-mono text-[12px] tracking-[0.04em] text-foreground",
                    "transition-colors group-hover:border-[color:var(--design-accent)] group-hover:text-[color:var(--design-accent)]",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  )}
                >
                  <span>
                    <span aria-hidden className="mr-1 text-[color:var(--design-accent)]">
                      $
                    </span>
                    {step.cmd}
                  </span>
                  <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                    {"\u2192"}
                  </span>
                </Link>
              </motion.li>
            </BlurFade>
          ))}
        </ol>
      </div>
    </section>
  );
}
