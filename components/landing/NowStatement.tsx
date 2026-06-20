"use client";

import { motion } from "motion/react";
import { BlurFade } from "@/components/registry/magicui/blur-fade";

const BEATS: { year: string; line: string; tag: string }[] = [
  {
    year: "2024",
    line: "Currently shipping agent orchestration at a fintech infra shop.",
    tag: "Now"},
  {
    year: "2023",
    line: "Before that: NestJS APIs under contract for two enterprise clients.",
    tag: "Prior"},
  {
    year: "After hours",
    line: "A PyTorch language model that runs on a single consumer GPU.",
    tag: "Side"}];

export function NowStatement() {
  return (
    <section
      id="01"
      aria-labelledby="now-heading"
      className="border-b border-[color:var(--design-rule)] bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <BlurFade inView inViewMargin="-10%">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.34em] text-[color:var(--design-secondary)]">
                01 / Now
              </p>
            </BlurFade>
            <BlurFade inView inViewMargin="-10%" delay={0.06}>
              <h2
                id="now-heading"
                className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-[color:var(--design-ink)] sm:text-5xl"
              >
                What's shipping.
              </h2>
            </BlurFade>
            <BlurFade inView inViewMargin="-10%" delay={0.14}>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-[color-mix(in_srgb,var(--design-ink)_70%,transparent)]">
                A manifesto beat, updated when the work changes. Three lines,
                one quarter.
              </p>
            </BlurFade>
          </div>
          <BlurFade inView inViewMargin="-10%" delay={0.1}>
            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2, margin: "0px 0px -10% 0px" }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.12 } }}}
              className="divide-y divide-[color:var(--design-rule)] border-y border-[color:var(--design-rule)]"
            >
              {BEATS.map((b) => (
                <motion.li
                  key={b.year}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }}}}
                  className="grid grid-cols-[5rem_1fr] gap-6 py-6 sm:grid-cols-[7rem_1fr] sm:py-8"
                >
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-[color:var(--design-secondary)]">
                    {b.tag}
                  </span>
                  <div>
                    <p className="text-lg leading-snug text-[color:var(--design-ink)] sm:text-xl">
                      {b.line}
                    </p>
                    <p className="mt-2 font-mono text-xs tabular-nums text-[color:var(--design-secondary)]">
                      {b.year}
                    </p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
