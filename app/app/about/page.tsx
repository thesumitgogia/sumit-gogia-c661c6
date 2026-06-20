import * as React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { BlurFade } from "@/components/registry/magicui/blur-fade";
import { DotPattern } from "@/components/registry/magicui/dot-pattern";
import { BorderBeam } from "@/components/registry/magicui/border-beam";
import { TIMELINE, STACK_MATRIX } from "@/lib/client/portfolio-dict";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About · sumit",
  description:
    "Plain text, no form to fill in. Bio, experience timeline, and contact anchors."};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Bio />
      <Timeline />
      <StackMatrix />
      <Contact />
    </>
  );
}

function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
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
        <div className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
          <Link
            href="/app"
            className="border-b border-transparent transition-colors hover:border-foreground hover:text-foreground"
          >
            console
          </Link>
          <span aria-hidden>/</span>
          <span className="text-foreground">/about</span>
        </div>
        <div className="mt-6 grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
              <span aria-hidden className="text-[color:var(--design-accent)]">
                &gt;
              </span>
              $ cat /about --full
            </p>
            <h1
              id="about-hero-heading"
              className="mt-5 font-display text-[clamp(2.25rem,5.6vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-foreground text-balance"
            >
              Plain text, no form to fill in.
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted-foreground sm:text-base">
              Bio, experience timeline, the full stack matrix, and four
              anchors. The shortest path to a conversation.
            </p>
          </div>
          <p className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase lg:text-right">
            rev. 2026.01 · last update 2 weeks ago
          </p>
        </div>
      </div>
    </section>
  );
}

function Bio() {
  return (
    <section
      aria-labelledby="bio-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
              bio
            </p>
            <h2
              id="bio-heading"
              className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-foreground text-balance"
            >
              Eight years on Node. Two on PyTorch.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
              Three sentences, not a paragraph. The work is the proof; the
              rest is plumbing.
            </p>
          </div>
          <div className="space-y-5 text-[15.5px] leading-[1.75] text-foreground/90">
            <p>
              I am a full-stack engineer focused on the MEAN stack and
              Agentic AI. I ship typed services, build small models, and
              write tooling that makes the work legible.
            </p>
            <p>
              I do not run growth experiments, ship splash pages, or pretend
              an API call is a product. The eval harness is a deliverable.
              The postmortem is a code change.
            </p>
            <p>
              Currently shipping: a custom PyTorch language model, an
              autonomous multi-agent system, and the open-source parts of
              both. Open to full-time roles and short contracts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section
      aria-labelledby="timeline-heading"
      className="border-b border-border bg-card"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
              timeline
            </p>
            <h2
              id="timeline-heading"
              className="mt-4 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground text-balance"
            >
              The last eight years, in order.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
              One entry per role. The body is the part that does not fit on
              a resume.
            </p>
          </div>
          <ol className="relative">
            <span
              aria-hidden
              className="absolute bottom-3 left-[3.5rem] top-3 w-px bg-border sm:left-[4.5rem]"
            />
            {TIMELINE.map((row, i) => (
              <BlurFade
                key={row.year}
                inView
                inViewMargin="-10%"
                delay={0.05 + i * 0.07}
              >
                <li className="relative grid grid-cols-[5rem_1fr] gap-4 py-4 sm:grid-cols-[6rem_1fr] sm:gap-6">
                  <span className="font-mono text-[11.5px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
                    {row.year}
                  </span>
                  <span
                    aria-hidden
                    className="absolute left-[2.75rem] top-6 z-10 h-2 w-2 rounded-full border border-border bg-background sm:left-[3.75rem]"
                  >
                    {i === 0 ? (
                      <span className="absolute inset-0 m-auto h-1 w-1 rounded-full bg-[color:var(--design-accent)]" />
                    ) : null}
                  </span>
                  <div className="pl-2 sm:pl-4">
                    <p className="font-mono text-[10.5px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
                      {row.role}
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold tracking-[-0.01em] text-foreground">
                      {row.org}
                    </p>
                    <p className="mt-1 max-w-2xl text-[14px] leading-6 text-muted-foreground">
                      {row.body}
                    </p>
                  </div>
                </li>
              </BlurFade>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function StackMatrix() {
  return (
    <section
      aria-labelledby="matrix-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
              stack matrix
            </p>
            <h2
              id="matrix-heading"
              className="mt-4 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground text-balance"
            >
              The full stack, by years.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
              Years of shipping with the tool, plus the most recent project
              that used it. The matrix is exhaustive, not aspirational.
            </p>
          </div>

          <ul className="divide-y divide-border overflow-hidden rounded-md border border-border bg-card">
            {STACK_MATRIX.map((group, gi) => (
              <li key={group.group} className="p-5 sm:p-6">
                <div className="flex items-baseline justify-between border-b border-border pb-3">
                  <span className="font-mono text-[10.5px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
                    {String(gi + 1).padStart(2, "0")} · {group.group}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
                    {group?.items?.length} cells
                  </span>
                </div>
                <ul className="mt-3 divide-y divide-border">
                  {group.items.map((it) => (
                    <li
                      key={it.name}
                      className="grid grid-cols-[1fr_auto_auto] items-center gap-3 py-2.5 first:pt-0 last:pb-0"
                    >
                      <span className="font-mono text-[13px] tracking-[0.04em] text-foreground">
                        {it.name}
                      </span>
                      <span className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
                        last · {it.last}
                      </span>
                      <span
                        className={cn(
                          "rounded-sm border border-border px-1.5 py-0.5 font-mono text-[10px] tabular-nums uppercase tracking-[0.18em]",
                          it.years >= 5
                            ? "border-[color:var(--design-accent)] text-[color:var(--design-accent)]"
                            : "text-muted-foreground",
                        )}
                      >
                        {it.years}y
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="border-b border-border bg-card"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
              contact
            </p>
            <h2
              id="contact-heading"
              className="mt-4 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground text-balance"
            >
              Four ways to reach me.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
              Email is the lowest friction. Pick whichever channel matches
              the question.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-md border border-border bg-background">
            <BorderBeam
              size={120}
              duration={9}
              colorFrom="var(--design-accent)"
              colorTo="transparent"
              borderWidth={1}
            />
            <ul className="divide-y divide-border font-mono text-[12.5px] leading-7">
              {[
                { label: "email", value: "hello@sumitgogia.dev", href: "mailto:hello@sumitgogia.dev", arrow: "→" },
                { label: "github", value: "github.com/sumitgogia", href: "https://github.com/sumitgogia", arrow: "↗" },
                { label: "linkedin", value: "linkedin.com/in/sumitgogia", href: "https://linkedin.com/in/sumitgogia", arrow: "↗" },
                { label: "calendar", value: "cal.com/sumitgogia/30m", href: "#", arrow: "↗" }].map((row) => (
                <li
                  key={row.label}
                  className="grid grid-cols-[6rem_1fr_auto] items-center gap-3 px-5 py-3.5"
                >
                  <span className="text-muted-foreground uppercase tracking-[0.18em] text-[10.5px]">
                    {row.label}
                  </span>
                  <Link
                    href={row.href}
                    target={row.href.startsWith("http") ? "_blank" : undefined}
                    rel={row.href.startsWith("http") ? "noreferrer" : undefined}
                    className="truncate text-foreground transition-colors hover:text-[color:var(--design-accent)]"
                  >
                    {row.value}
                  </Link>
                  <span aria-hidden className="text-muted-foreground">
                    {row.arrow}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
