"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { BlurFade } from "@/components/registry/magicui/blur-fade";
import { NumberTicker } from "@/components/registry/magicui/number-ticker";
import { MagicCard } from "@/components/registry/magicui/magic-card";
import { BorderBeam } from "@/components/registry/magicui/border-beam";
import { DotPattern } from "@/components/registry/magicui/dot-pattern";
import { Marquee } from "@/components/registry/magicui/marquee";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  CONSOLE,
  CONSOLE_STATS,
  ACTIVITY,
  PROJECTS,
  TOOLS} from "@/lib/client/portfolio-dict";

const FEATURED = PROJECTS.slice(0, 3);

export default function ConsolePage() {
  return (
    <>
      <ConsoleHero />
      <StatsBand />
      <ActivityLog />
      <FeaturedProjects />
      <StackMarquee />
      <ToolsLaunch />
      <TerminalContact />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Hero band                                                                  */
/* -------------------------------------------------------------------------- */

function ConsoleHero() {
  const [now, setNow] = React.useState<string | null>(null);
  React.useEffect(() => {
    const update = () => {
      const d = new Date();
      const hh = String(d.getUTCHours()).padStart(2, "0");
      const mm = String(d.getUTCMinutes()).padStart(2, "0");
      const ss = String(d.getUTCSeconds()).padStart(2, "0");
      setNow(`${hh}:${mm}:${ss} utc`);
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      aria-labelledby="console-hero"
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
        <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <BlurFade delay={0.05} duration={0.5}>
              <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
                <span aria-hidden className="text-[color:var(--design-accent)]">
                  &gt;
                </span>
                {CONSOLE.kicker}
              </p>
            </BlurFade>
            <h1
              id="console-hero"
              className="mt-6 font-display text-[clamp(2.25rem,5.6vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-foreground text-balance"
            >
              {CONSOLE.heading}
            </h1>
            <BlurFade delay={0.15} duration={0.55}>
              <p className="mt-5 max-w-xl text-[15px] leading-7 text-muted-foreground sm:text-base">
                {CONSOLE.sub}
              </p>
            </BlurFade>
            <BlurFade delay={0.25} duration={0.55}>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/app/work"
                  className={cn(
                    "group inline-flex items-center gap-2 rounded-md bg-[color:var(--design-accent)] px-4 py-2.5",
                    "font-mono text-[12px] tracking-[0.18em] text-[color:var(--design-accent-foreground)] uppercase",
                    "transition-colors hover:bg-foreground hover:text-background",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  )}
                >
                  Browse the work
                  <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                    {"→"}
                  </span>
                </Link>
                <Link
                  href="/app/tools"
                  className={cn(
                    "inline-flex items-center gap-2 rounded-md border border-border bg-transparent px-4 py-2.5",
                    "font-mono text-[12px] tracking-[0.18em] text-foreground uppercase",
                    "transition-colors hover:border-foreground hover:bg-foreground hover:text-background",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  )}
                >
                  Open a tool
                </Link>
              </div>
            </BlurFade>
          </div>

          <BlurFade delay={0.2} duration={0.6} className="w-full">
            <div className="relative overflow-hidden rounded-md border border-border bg-card">
              <BorderBeam
                size={120}
                duration={9}
                colorFrom="var(--design-accent)"
                colorTo="transparent"
                borderWidth={1}
              />
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                  <span aria-hidden className="h-2 w-2 rounded-full bg-[color:var(--design-accent)]" />
                  <span className="font-mono text-[11px] tracking-[0.22em] text-foreground uppercase">
                    console.boot
                  </span>
                </div>
                <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
                  <span className="text-[color:var(--design-accent)]">online</span>
                  <span aria-hidden className="h-1 w-1 rounded-full bg-muted-foreground" />
                  <span suppressHydrationWarning>{now ?? "--:--:-- utc"}</span>
                </div>
              </div>
              <dl className="grid grid-cols-2 divide-x divide-y divide-border border-border [&>*]:border-border">
                {[
                  { k: "build", v: CONSOLE.build },
                  { k: "status", v: CONSOLE.status },
                  { k: "uptime", v: CONSOLE.uptime },
                  { k: "region", v: CONSOLE.region }].map((row) => (
                  <div
                    key={row.k}
                    className="flex flex-col gap-1 px-4 py-3 first:border-l-0"
                  >
                    <dt className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
                      {row.k}
                    </dt>
                    <dd className="font-mono text-[12.5px] text-foreground tabular-nums">
                      {row.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Stats band                                                                 */
/* -------------------------------------------------------------------------- */

function StatsBand() {
  return (
    <section
      aria-labelledby="stats-heading"
      className="border-b border-border bg-card"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <h2 id="stats-heading" className="sr-only">
          Console metrics
        </h2>
        <dl className="grid grid-cols-2 divide-x divide-y divide-border border-y border-border lg:grid-cols-4 lg:divide-y-0">
          {CONSOLE_STATS.map((s, i) => (
            <div
              key={s.k}
              className="flex flex-col gap-2 px-4 py-5 first:pl-0 lg:py-6"
            >
              <dt className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
                {String(i + 1).padStart(2, "0")} · {s.k}
              </dt>
              <dd className="flex items-baseline gap-1 text-foreground">
                <NumberTicker
                  value={s.v}
                  startValue={0}
                  delay={0.15 + i * 0.08}
                  className="font-display text-4xl font-semibold tracking-[-0.02em] lg:text-5xl text-current"
                />
                {s.suffix ? (
                  <span className="font-mono text-sm text-muted-foreground">
                    {s.suffix}
                  </span>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Live activity feed                                                         */
/* -------------------------------------------------------------------------- */

function ActivityLog() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.25, margin: "-10% 0px" });
  const [armed, setArmed] = React.useState(false);
  React.useEffect(() => {
    if (inView) setArmed(true);
  }, [inView]);

  return (
    <section
      aria-labelledby="activity-heading"
      className="relative border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <BlurFade  delay={0.05}>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
                01 · live trace
              </p>
            </BlurFade>
            <BlurFade  delay={0.1}>
              <h2
                id="activity-heading"
                className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-foreground text-balance"
              >
                What the work looks like in motion.
              </h2>
            </BlurFade>
            <BlurFade  delay={0.15}>
              <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
                A rolling log of the kind of output these systems produce. Each
                line is a real artifact — a build, a commit, an inference trace.
              </p>
            </BlurFade>
            <BlurFade  delay={0.2}>
              <dl className="mt-8 grid grid-cols-3 divide-x divide-border border-y border-border">
                <StatCell
                  k="models"
                  value={
                    <NumberTicker
                      value={1}
                      startValue={0}
                      delay={0.2}
                      className="font-display text-3xl font-semibold text-current"
                    />
                  }
                  unit="shipped"
                />
                <StatCell
                  k="agents"
                  value={
                    <NumberTicker
                      value={4}
                      startValue={0}
                      delay={0.3}
                      className="font-display text-3xl font-semibold text-current"
                    />
                  }
                  unit="in mesh"
                />
                <StatCell
                  k="p99"
                  value={
                    <NumberTicker
                      value={42}
                      startValue={0}
                      delay={0.4}
                      className="font-display text-3xl font-semibold text-current"
                    />
                  }
                  unit="ms"
                />
              </dl>
            </BlurFade>
          </div>

          <BlurFade  delay={0.2}>
            <div ref={ref} className="rounded-md border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                  <span aria-hidden className="h-2 w-2 rounded-full bg-[color:var(--design-accent)]" />
                  <span className="font-mono text-[11px] tracking-[0.22em] text-foreground uppercase">
                    console.log
                  </span>
                </div>
                <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
                  <span>stream live</span>
                  <span aria-hidden className="h-1 w-1 rounded-full bg-muted-foreground" />
                  <span suppressHydrationWarning>{nowLabel() ?? "14:02 utc"}</span>
                </div>
              </div>
              <ol aria-label="Recent activity" className="divide-y divide-border">
                {ACTIVITY.map((evt, i) => (
                  <motion.li
                    key={`${evt.ts}-${i}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={armed ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
                    transition={{
                      duration: 0.32,
                      delay: 0.1 + i * 0.06,
                      ease: [0.16, 1, 0.3, 1]}}
                    className="grid grid-cols-[auto_auto_1fr] items-center gap-3 px-4 py-2.5 font-mono text-[12px] leading-6"
                  >
                    <span className="text-muted-foreground tabular-nums">
                      {evt.ts}
                    </span>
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

/* -------------------------------------------------------------------------- */
/* Featured work (console perspective)                                        */
/* -------------------------------------------------------------------------- */

function FeaturedProjects() {
  return (
    <section
      id="work"
      aria-labelledby="featured-heading"
      className="relative border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <BlurFade  delay={0.05}>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
                02 · featured work
              </p>
            </BlurFade>
            <BlurFade  delay={0.1}>
              <h2
                id="featured-heading"
                className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-foreground text-balance"
              >
                Three projects. One surface.
              </h2>
            </BlurFade>
          </div>
          <BlurFade  delay={0.15}>
            <Link
              href="/app/work"
              className="group inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.18em] text-foreground uppercase"
            >
              <span className="border-b border-transparent transition-colors group-hover:border-[color:var(--design-accent)]">
                See all projects
              </span>
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                {"→"}
              </span>
            </Link>
          </BlurFade>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <BlurFade
            inView
            inViewMargin="-10%"
            delay={0.1}
            className="lg:col-span-2"
          >
            <ConsoleWorkCard project={FEATURED[0]} large />
          </BlurFade>
          <BlurFade  delay={0.18}>
            <ConsoleWorkCard project={FEATURED[1]} />
          </BlurFade>
          <BlurFade
            inView
            inViewMargin="-10%"
            delay={0.26}
            className="lg:col-span-2"
          >
            <ConsoleWorkCard project={FEATURED[2]} large />
          </BlurFade>
        </div>
      </div>
    </section>
  );
}

function ConsoleWorkCard({
  project,
  large}: {
  project: (typeof PROJECTS)[number];
  large?: boolean;
}) {
  return (
    <MagicCard
      gradientSize={260}
      gradientColor="var(--design-accent)"
      gradientFrom="var(--design-accent)"
      gradientTo="var(--design-ink)"
      gradientOpacity={0.14}
      className="h-full"
    >
      <Link
        href={`/app/work/${project.slug}`}
        className={cn(
          "group relative flex h-full flex-col justify-between gap-8 rounded-md border border-border bg-card p-6",
          "transition-colors hover:border-foreground/40 sm:p-8",
          large && "min-h-[260px]",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
              /{project.slug.split("-")[0]}
            </span>
            <span aria-hidden className="h-1 w-1 rounded-full bg-muted-foreground/60" />
            <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
              {project.year}
            </span>
            <span aria-hidden className="h-1 w-1 rounded-full bg-muted-foreground/60" />
            <Badge
              variant="outline"
              className={cn(
                "rounded-sm border-border px-1.5 py-0 font-mono text-[9.5px] tracking-[0.22em] uppercase",
                project.status === "active" && "border-[color:var(--design-accent)] text-[color:var(--design-accent)]",
              )}
            >
              {project.status}
            </Badge>
          </div>
          <span
            aria-hidden
            className="font-mono text-[12px] tracking-[0.18em] text-muted-foreground uppercase"
          >
            open
            <span className="ml-1.5 inline-block transition-transform group-hover:translate-x-1">
              {"→"}
            </span>
          </span>
        </div>

        <div>
          <h3 className="font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground">
            {project.name}
          </h3>
          <p className="mt-3 max-w-2xl text-[14.5px] leading-7 text-muted-foreground">
            {project.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-border pt-4">
          <ul className="flex flex-wrap items-center gap-1.5">
            {project.stack.map((s) => (
              <li
                key={s}
                className="rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[10.5px] tracking-[0.06em] text-foreground/80"
              >
                {s}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
            <span>{project.role}</span>
            <span aria-hidden className="h-1 w-1 rounded-full bg-muted-foreground/60" />
            <span className="text-foreground">{project.metric_value}</span>
            <span>{project.metric_unit}</span>
          </div>
        </div>
      </Link>
    </MagicCard>
  );
}

/* -------------------------------------------------------------------------- */
/* Stack marquee                                                              */
/* -------------------------------------------------------------------------- */

const STACK_PILLS = [
  "Angular", "TypeScript", "NestJS", "Node.js", "MongoDB",
  "PyTorch", "LangChain", "Multi-agent", "RAG", "Express",
  "GraphQL", "Redis", "Python", "Rust", "WebAssembly"];

function StackMarquee() {
  return (
    <section
      aria-labelledby="stack-marquee-heading"
      className="relative overflow-hidden border-b border-border bg-card"
    >
      <h2 id="stack-marquee-heading" className="sr-only">
        Stack pills, scrolling
      </h2>
      <div className="border-y border-border py-6">
        <Marquee
          pauseOnHover
          className="[--gap:0.5rem] [--duration:36s]"
        >
          {STACK_PILLS.map((p) => (
            <span
              key={p}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 font-mono text-[11.5px] tracking-[0.04em] text-foreground/80"
            >
              <span aria-hidden className="h-1 w-1 rounded-full bg-[color:var(--design-accent)]" />
              {p}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Tools quick-launch                                                         */
/* -------------------------------------------------------------------------- */

function ToolsLaunch() {
  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="relative border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <BlurFade  delay={0.05}>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
                03 · tools
              </p>
            </BlurFade>
            <BlurFade  delay={0.1}>
              <h2
                id="tools-heading"
                className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-foreground text-balance"
              >
                Three tools. All interactive.
              </h2>
            </BlurFade>
          </div>
          <BlurFade  delay={0.15}>
            <p className="max-w-md text-[15px] leading-7 text-muted-foreground">
              Toy surfaces built to spec a real research workflow. The math is
              real; the data is mock. Open one to see the structure.
            </p>
          </BlurFade>
        </div>

        <ol className="mt-10 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3">
          {TOOLS.map((tool, i) => (
            <BlurFade
              key={tool.slug}
              inView
              inViewMargin="-10%"
              delay={0.1 + i * 0.08}
              className="h-full"
            >
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="group flex h-full flex-col bg-background p-6"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
                    {tool.kicker}
                  </span>
                  <span aria-hidden className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    {String(i + 1).padStart(2, "0")}/03
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.01em] text-foreground">
                  {tool.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {tool.summary}
                </p>
                <Link
                  href={tool.href}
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
                    run {tool.slug}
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

/* -------------------------------------------------------------------------- */
/* Terminal contact / closing                                                  */
/* -------------------------------------------------------------------------- */

function TerminalContact() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="relative border-b border-border bg-card"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <BlurFade  delay={0.05}>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
                04 · contact
              </p>
            </BlurFade>
            <BlurFade  delay={0.1}>
              <h2
                id="contact-heading"
                className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-foreground text-balance"
              >
                Reach out. No form to fill in.
              </h2>
            </BlurFade>
            <BlurFade  delay={0.15}>
              <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
                Open work, contract work, conversation about a model. Email is
                the lowest friction. GitHub and LinkedIn below for everything
                else.
              </p>
            </BlurFade>
          </div>
          <BlurFade  delay={0.2}>
            <ConsoleTerminal />
          </BlurFade>
        </div>
      </div>
    </section>
  );
}

function ConsoleTerminal() {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-background">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <span aria-hidden className="h-2 w-2 rounded-full bg-[color:var(--design-accent)]" />
          <span className="font-mono text-[11px] tracking-[0.22em] text-foreground uppercase">
            contact.sh
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
          interactive
        </span>
      </div>
      <ul className="divide-y divide-border font-mono text-[12.5px] leading-7">
        {[
          { label: "email", value: "hello@sumitgogia.dev", href: "mailto:hello@sumitgogia.dev", arrow: "→" },
          { label: "github", value: "github.com/sumitgogia", href: "https://github.com/sumitgogia", arrow: "\u2197" },
          { label: "linkedin", value: "linkedin.com/in/sumitgogia", href: "https://linkedin.com/in/sumitgogia", arrow: "\u2197" },
          { label: "calendar", value: "cal.com/sumitgogia/30m", href: "#", arrow: "\u2197" }].map((row) => (
          <li key={row.label} className="grid grid-cols-[5rem_1fr_auto] items-center gap-3 px-4 py-2.5">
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
  );
}

/* -------------------------------------------------------------------------- */
/* Hydration-safe "now" label                                                  */
/* -------------------------------------------------------------------------- */

function nowLabel(): string | null {
  // Server-render: return null (placeholder rendered in JSX).
  // Client useEffect updates the actual time.
  return null;
}
