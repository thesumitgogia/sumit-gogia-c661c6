"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { BlurFade } from "@/components/registry/magicui/blur-fade";
import { SKILLS, ACCENT } from "@/lib/landing/dict";
import { cn } from "@/lib/utils";

/**
 * SkillMatrix - the signature moment.
 * Hairline-ruled grid of skill pills, grouped by domain (Frontend / Backend
 * / AI). Pills float in generous whitespace; the indigo accent only ever
 * appears on the active pill and on the focused-CTA outline. Click a group
 * label to focus that column.
 */
export function SkillMatrix() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-b border-border bg-card"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Left rail - copy + group toggles. */}
          <div>
            <BlurFade inView inViewMargin="-10%" delay={0.05}>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
                {SKILLS.kicker}
              </p>
            </BlurFade>
            <BlurFade inView inViewMargin="-10%" delay={0.1}>
              <h2
                id="skills-heading"
                className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-foreground text-balance"
              >
                {SKILLS.heading}
              </h2>
            </BlurFade>
            <BlurFade inView inViewMargin="-10%" delay={0.15}>
              <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
                {SKILLS.body}
              </p>
            </BlurFade>

            {/* Group selector. Tapping focuses that column; tapping again clears. */}
            <BlurFade inView inViewMargin="-10%" delay={0.2}>
              <div
                role="tablist"
                aria-label="Skill groups"
                className="mt-8 flex flex-col divide-y divide-border border-y border-border"
              >
                {SKILLS.groups.map((g, i) => {
                  const on = active === i;
                  return (
                    <button
                      key={g.label}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => setActive(on ? null : i)}
                      className={cn(
                        "group flex items-center justify-between gap-4 px-1 py-3 text-left",
                        "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          aria-hidden
                          className={cn(
                            "font-mono text-[11px] tabular-nums transition-colors",
                            on ? "text-[color:var(--design-accent)]" : "text-muted-foreground",
                          )}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "font-display text-base font-medium tracking-[-0.01em] transition-colors",
                            on ? "text-foreground" : "text-foreground/80 group-hover:text-foreground",
                          )}
                        >
                          {g.label}
                        </span>
                      </span>
                      <span
                        aria-hidden
                        className={cn(
                          "font-mono text-[11px] tracking-[0.18em] uppercase transition-colors",
                          on
                            ? "text-[color:var(--design-accent)]"
                            : "text-muted-foreground group-hover:text-foreground",
                        )}
                      >
                        {on ? "selected" : "view \u2192"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </BlurFade>
          </div>

          {/* Right rail - the matrix. */}
          <BlurFade inView inViewMargin="-10%" delay={0.15}>
            <div
              role="tabpanel"
              aria-label="Skill pills"
              className="rounded-md border border-border bg-background p-6 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
                  capability.matrix
                </span>
                <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
                  {SKILLS.groups.reduce((n, g) => n + g.items.length, 0)} cells
                </span>
              </div>
              <div className="mt-6 space-y-7">
                {SKILLS.groups.map((group, gi) => {
                  const dim = active !== null && active !== gi;
                  return (
                    <motion.div
                      key={group.label}
                      animate={{ opacity: dim ? 0.35 : 1 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden
                          className={cn(
                            "font-mono text-[10px] tracking-[0.22em] uppercase",
                            active === gi
                              ? "text-[color:var(--design-accent)]"
                              : "text-muted-foreground",
                          )}
                        >
                          {String(gi + 1).padStart(2, "0")}
                        </span>
                        <span className="font-mono text-[12px] tracking-[0.18em] text-foreground uppercase">
                          {group.label}
                        </span>
                        <span
                          aria-hidden
                          className="h-px flex-1 bg-border"
                        />
                        <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
                          {group?.items?.length}
                        </span>
                      </div>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {group.items.map((item, ii) => (
                          <motion.li
                            key={item}
                            initial={{ opacity: 0, y: 4 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.6 }}
                            transition={{
                              duration: 0.32,
                              delay: ii * 0.04,
                              ease: [0.16, 1, 0.3, 1]}}
                          >
                            <span
                              className={cn(
                                "inline-flex items-center rounded-full border px-3 py-1.5",
                                "font-mono text-[12px] tracking-[0.02em] text-foreground",
                                "border-border bg-card",
                                "transition-colors hover:border-foreground hover:bg-foreground hover:text-background",
                                active === gi &&
                                  "border-[color:var(--design-accent)] text-[color:var(--design-accent)] hover:border-[color:var(--design-accent)] hover:bg-[color:var(--design-accent)] hover:text-[color:var(--design-accent-foreground)]",
                              )}
                              style={active === gi ? { borderColor: ACCENT.hex } : undefined}
                            >
                              {item}
                            </span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
