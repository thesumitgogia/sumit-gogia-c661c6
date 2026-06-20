"use client";

import { useEffect, useState } from "react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { BlurFade } from "@/components/registry/magicui/blur-fade";
import { NumberTicker } from "@/components/registry/magicui/number-ticker";
import { TRACE } from "@/lib/landing/dict";
import { cn } from "@/lib/utils";

/**
 * LiveTrace. Animated log feed - the work shown as running output, not
 * screenshots. A small stats band above the feed (NumberTicker) shows
 * three operational numbers. Each log line animates in with a stagger
 * once the section enters the viewport.
 */
export function LiveTrace() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.25, margin: "-10% 0px" });
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (inView) setArmed(true);
  }, [inView]);

  return (
    <section
      id="trace"
      aria-labelledby="trace-heading"
      className="relative border-b border-border bg-card"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div ref={ref} className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <BlurFade inView inViewMargin="-10%" delay={0.05}>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
                {TRACE.kicker}
              </p>
            </BlurFade>
            <BlurFade inView inViewMargin="-10%" delay={0.1}>
              <h2
                id="trace-heading"
                className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-foreground text-balance"
              >
                {TRACE.heading}
              </h2>
            </BlurFade>
            <BlurFade inView inViewMargin="-10%" delay={0.15}>
              <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
                {TRACE.body}
              </p>
            </BlurFade>

            {/* Stats band - hairline-ruled cells. */}
            <BlurFade inView inViewMargin="-10%" delay={0.2}>
              <dl className="mt-8 grid grid-cols-3 divide-x divide-border border-y border-border">
                <StatCell
                  k="models"
                  value={<NumberTicker value={1} startValue={0} delay={0.2} className="font-display text-3xl font-semibold text-current" />}
                  unit="shipped"
                />
                <StatCell
                  k="agents"
                  value={<NumberTicker value={4} startValue={0} delay={0.3} className="font-display text-3xl font-semibold text-current" />}
                  unit="in mesh"
                />
                <StatCell
                  k="p99"
                  value={<NumberTicker value={42} startValue={0} delay={0.4} className="font-display text-3xl font-semibold text-current" />}
                  unit="ms"
                />
              </dl>
            </BlurFade>
          </div>

          {/* Log feed panel. */}
          <BlurFade inView inViewMargin="-10%" delay={0.2}>
            <div className="rounded-md border border-border bg-background">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                  <span aria-hidden className="h-2 w-2 rounded-full bg-[color:var(--design-accent)]" />
                  <span className="font-mono text-[11px] tracking-[0.22em] text-foreground uppercase">
                    portfolio.log
                  </span>
                </div>
                <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
                  <span>stream live</span>
                  <span aria-hidden className="h-1 w-1 rounded-full bg-muted-foreground" />
                  <span>14:02 utc</span>
                </div>
              </div>
              <ol
                aria-label="Recent activity log"
                className="divide-y divide-border"
              >
                {TRACE.events.map((evt, i) => (
                  <motion.li
                    key={`${evt.ts}-${i}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={armed ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
                    transition={{
                      duration: 0.32,
                      delay: 0.15 + i * 0.08,
                      ease: [0.16, 1, 0.3, 1]}}
                    className="grid grid-cols-[auto_auto_1fr] items-center gap-3 px-4 py-2.5 font-mono text-[12px] leading-6"
                  >
                    <span className="text-muted-foreground tabular-nums">{evt.ts}</span>
                    <span
                      className={cn(
                        "rounded-sm border px-1.5 py-0.5 text-[10px] tracking-[0.16em] uppercase",
                        evt.level === "info"
                          ? "border-border text-muted-foreground"
                          : "border-[color:var(--design-accent)] text-[color:var(--design-accent)]",
                      )}
                    >
                      {evt.level}
                    </span>
                    <span className="truncate text-foreground/90">{evt.msg}</span>
                  </motion.li>
                ))}
              </ol>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}

interface StatCellProps {
  k: string;
  unit: string;
  value: React.ReactNode;
}

function StatCell({ k, unit, value }: StatCellProps) {
  return (
    <div className="flex flex-col gap-1 px-3 py-3 first:pl-0">
      <dt className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
        {k}
      </dt>
      <dd className="flex items-baseline gap-1 text-foreground">
        {value}
        <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
          {unit}
        </span>
      </dd>
    </div>
  );
}
