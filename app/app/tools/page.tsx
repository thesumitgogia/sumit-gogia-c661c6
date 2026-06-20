"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { BlurFade } from "@/components/registry/magicui/blur-fade";
import { DotPattern } from "@/components/registry/magicui/dot-pattern";
import { cn } from "@/lib/utils";
import { TOOLS } from "@/lib/client/portfolio-dict";

export default function ToolsIndexPage() {
  return (
    <>
      <ToolsHero />
      <ToolsGrid />
    </>
  );
}

function ToolsHero() {
  return (
    <section
      aria-labelledby="tools-hero-heading"
      className="relative isolate overflow-hidden border-b border-border bg-background"
    >
      <DotPattern
        width={20}
        height={20}
        cx={1}
        cy={1}
        cr={1}
        className="opacity-20 text-muted-foreground [mask-image:radial-gradient(ellipse_at_top_left,white,transparent_65%)]"
      />
      <div className="relative z-10 mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <BlurFade delay={0.05} duration={0.5}>
              <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
                <span aria-hidden className="text-[color:var(--design-accent)]">
                  &gt;
                </span>
                $ ls /tools --all
              </p>
            </BlurFade>
            <h1
              id="tools-hero-heading"
              className="mt-6 font-display text-[clamp(2.25rem,5.6vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-foreground text-balance"
            >
              Three tools, all interactive.
            </h1>
            <BlurFade delay={0.15} duration={0.55}>
              <p className="mt-5 max-w-xl text-[15px] leading-7 text-muted-foreground sm:text-base">
                Toy surfaces built to spec a real research workflow. The math
                is real; the data is mock. Open one to see the structure, then
                the next, then the next.
              </p>
            </BlurFade>
          </div>

          <BlurFade delay={0.2} duration={0.55}>
            <div className="overflow-hidden rounded-md border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <span className="font-mono text-[11px] tracking-[0.22em] text-foreground uppercase">
                  tools.manifest
                </span>
                <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
                  3 entries
                </span>
              </div>
              <ol className="divide-y divide-border font-mono text-[12px]">
                {TOOLS.map((t, i) => (
                  <li
                    key={t.slug}
                    className="grid grid-cols-[3rem_1fr] items-center gap-3 px-4 py-2.5"
                  >
                    <span className="text-muted-foreground tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-foreground">
                      {t.kicker} · <span className="text-muted-foreground">{t.slug}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}

function ToolsGrid() {
  return (
    <section
      aria-labelledby="tools-grid-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <h2 id="tools-grid-heading" className="sr-only">
          Available tools
        </h2>
        <ol className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((t, i) => (
            <BlurFade
              key={t.slug}
              inView
              inViewMargin="-10%"
              delay={0.05 + i * 0.08}
              className="h-full"
            >
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="group flex h-full flex-col bg-background p-6"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
                    {t.kicker}
                  </span>
                  <span aria-hidden className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    {String(i + 1).padStart(2, "0")}/03
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.01em] text-foreground">
                  {t.name}
                </h3>
                <p className="mt-2 text-[14px] leading-6 text-muted-foreground">
                  {t.summary}
                </p>
                <div className="mt-6 flex-1" />
                <Link
                  href={t.href}
                  className={cn(
                    "inline-flex items-center justify-between gap-2 rounded-md border border-border bg-card px-3 py-2",
                    "font-mono text-[12px] tracking-[0.04em] text-foreground",
                    "transition-colors group-hover:border-[color:var(--design-accent)] group-hover:text-[color:var(--design-accent)]",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  )}
                >
                  <span>
                    <span aria-hidden className="mr-1 text-[color:var(--design-accent)]">
                      $
                    </span>
                    {(t.cta ?? "").toLowerCase()}
                  </span>
                  <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                    {"→"}
                  </span>
                </Link>
              </motion.div>
            </BlurFade>
          ))}
        </ol>
      </div>
    </section>
  );
}
