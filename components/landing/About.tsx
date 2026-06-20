"use client";

import Link from "next/link";
import { BlurFade } from "@/components/registry/magicui/blur-fade";
import { ABOUT } from "@/lib/landing/dict";
import { cn } from "@/lib/utils";

/**
 * About + Contact. Plain text. No form. Bio paragraph, a hairline-ruled
 * meta table, and three contact anchors (email, github, linkedin).
 * Fits the docs/terminal archetype - the surface reads like a README.
 */
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <BlurFade inView inViewMargin="-10%" delay={0.05}>
          <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
            {ABOUT.kicker}
          </p>
        </BlurFade>
        <BlurFade inView inViewMargin="-10%" delay={0.1}>
          <h2
            id="about-heading"
            className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-foreground text-balance"
          >
            {ABOUT.heading}
          </h2>
        </BlurFade>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-14">
          <BlurFade inView inViewMargin="-10%" delay={0.15}>
            <p className="max-w-2xl text-[15.5px] leading-[1.75] text-foreground/90">
              {ABOUT.bio}
            </p>
          </BlurFade>

          <BlurFade inView inViewMargin="-10%" delay={0.2}>
            <dl className="divide-y divide-border border-y border-border">
              {ABOUT.meta.map((m) => (
                <div
                  key={m.label}
                  className="grid grid-cols-[0.45fr_1fr] items-baseline gap-4 py-3"
                >
                  <dt className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
                    {m.label}
                  </dt>
                  <dd className="text-[14.5px] text-foreground">{m.value}</dd>
                </div>
              ))}
            </dl>
          </BlurFade>
        </div>

        <BlurFade inView inViewMargin="-10%" delay={0.25}>
          <ul
            aria-label="Contact"
            className="mt-10 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3"
          >
            {ABOUT.contacts.map((c) => {
              const external = c.href.startsWith("http");
              return (
                <li key={c.label} className="bg-background">
                  <Link
                    href={c.href}
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className={cn(
                      "group flex items-center justify-between gap-3 px-4 py-4",
                      "transition-colors hover:bg-foreground hover:text-background",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    )}
                  >
                    <span className="flex flex-col">
                      <span className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase group-hover:text-background/70">
                        {c.label}
                      </span>
                      <span className="mt-1 font-mono text-[13px] tracking-[0.04em] text-foreground group-hover:text-background">
                        {c.value}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className="font-mono text-[12px] text-muted-foreground transition-colors group-hover:text-background/80"
                    >
                      {external ? "\u2197" : "\u2192"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </BlurFade>
      </div>
    </section>
  );
}
