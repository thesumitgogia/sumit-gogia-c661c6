"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { BlurFade } from "@/components/registry/magicui/blur-fade";
import { DotPattern } from "@/components/registry/magicui/dot-pattern";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { JOBS } from "@/lib/client/portfolio-dict";

type LevelKey = "all" | "Senior" | "Mid" | "Junior";
type RemoteKey = "all" | "remote" | "onsite";
type StackKey = "all" | string;

const STACK_OPTIONS: ReadonlyArray<string> = Array.from(
  new Set(JOBS.flatMap((j) => j.stack)),
).sort();

function matchesStack(
  jobStack: ReadonlyArray<string>,
  filter: StackKey,
): boolean {
  if (filter === "all") return true;
  return jobStack.includes(filter);
}

export default function JobsPage() {
  const [level, setLevel] = React.useState<LevelKey>("all");
  const [remote, setRemote] = React.useState<RemoteKey>("all");
  const [stack, setStack] = React.useState<StackKey>("all");

  const filtered = React.useMemo(() => {
    return JOBS.filter((j) => {
      const levelOk = level === "all" || j.level === level;
      const remoteOk =
        remote === "all" ||
        (remote === "remote" ? j.remote : !j.remote);
      const stackOk = matchesStack(j.stack, stack);
      return levelOk && remoteOk && stackOk;
    });
  }, [level, remote, stack]);

  return (
    <>
      <JobsHero />
      <Filters
        level={level}
        remote={remote}
        stack={stack}
        onLevel={setLevel}
        onRemote={setRemote}
        onStack={setStack}
        total={JOBS.length}
        shown={filtered.length}
      />
      <JobsList jobs={filtered} />
    </>
  );
}

function JobsHero() {
  return (
    <section
      aria-labelledby="jobs-hero-heading"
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
            href="/app/tools"
            className="border-b border-transparent transition-colors hover:border-foreground hover:text-foreground"
          >
            tools
          </Link>
          <span aria-hidden>/</span>
          <span className="text-foreground">/jobs</span>
        </div>
        <div className="mt-6 grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
              <span aria-hidden className="text-[color:var(--design-accent)]">
                &gt;
              </span>
              T3 · hiring
            </p>
            <h1
              id="jobs-hero-heading"
              className="mt-5 font-display text-[clamp(2.25rem,5.6vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-foreground text-balance"
            >
              Job directory.
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted-foreground sm:text-base">
              A filterable index of mock job postings for a hiring partner.
              Filter by stack, level, and remote — see the listings that
              match.
            </p>
          </div>
          <p className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase lg:text-right">
            feed · mock · 10 entries
          </p>
        </div>
      </div>
    </section>
  );
}

interface FiltersProps {
  level: LevelKey;
  remote: RemoteKey;
  stack: StackKey;
  onLevel: (k: LevelKey) => void;
  onRemote: (k: RemoteKey) => void;
  onStack: (k: StackKey) => void;
  total: number;
  shown: number;
}

function Filters(p: FiltersProps) {
  return (
    <section
      aria-labelledby="jobs-filters-heading"
      className="sticky top-14 z-30 border-b border-border bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-3 lg:px-10">
        <h2 id="jobs-filters-heading" className="sr-only">
          Job filters
        </h2>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <FilterPills
            label="level"
            options={["all", "Senior", "Mid", "Junior"]}
            active={p.level}
            onChange={(k) => p.onLevel(k as LevelKey)}
            renderLabel={(k) => (k === "all" ? "All" : k)}
          />
          <FilterPills
            label="remote"
            options={["all", "remote", "onsite"]}
            active={p.remote}
            onChange={(k) => p.onRemote(k as RemoteKey)}
            renderLabel={(k) =>
              k === "all" ? "All" : k === "remote" ? "Remote" : "On-site"
            }
          />
          <FilterPills
            label="stack"
            options={["all", ...STACK_OPTIONS]}
            active={p.stack}
            onChange={(k) => p.onStack(k as StackKey)}
            renderLabel={(k) => (k === "all" ? "All" : k)}
          />
          <span className="ml-auto font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
            {String(p.shown).padStart(2, "0")} / {String(p.total).padStart(2, "0")} shown
          </span>
        </div>
      </div>
    </section>
  );
}

function FilterPills({
  label,
  options,
  active,
  onChange,
  renderLabel}: {
  label: string;
  options: ReadonlyArray<string>;
  active: string;
  onChange: (k: string) => void;
  renderLabel: (k: string) => string;
}) {
  return (
    <div
      role="group"
      aria-label={`Filter by ${label}`}
      className="flex items-center gap-1.5"
    >
      <span className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
        {label}
      </span>
      <div className="-mx-1 flex items-center gap-1 overflow-x-auto px-1">
        {options.map((opt) => {
          const on = active === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onChange(opt)}
              aria-pressed={on}
              className={cn(
                "shrink-0 rounded-md border border-transparent px-2.5 py-1",
                "font-mono text-[11px] tracking-[0.04em] uppercase",
                "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                on
                  ? "border-[color:var(--design-accent)] text-[color:var(--design-accent)]"
                  : "text-muted-foreground hover:border-border hover:text-foreground",
              )}
            >
              {renderLabel(opt)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function JobsList({ jobs }: { jobs: typeof JOBS }) {
  if (jobs.length === 0) {
    return (
      <section
        aria-labelledby="jobs-empty-heading"
        className="border-b border-border bg-background"
      >
        <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
          <div className="grid place-items-center rounded-md border border-dashed border-border bg-card py-20 text-center">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
                0 results
              </p>
              <p
                id="jobs-empty-heading"
                className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-foreground"
              >
                No postings match this filter.
              </p>
              <p className="mt-2 max-w-md text-[14px] leading-6 text-muted-foreground">
                The filter is exclusive. Loosen it — every posting lives
                under &quot;All&quot;.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="jobs-list-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <h2 id="jobs-list-heading" className="sr-only">
          Job listings
        </h2>
        <ul className="divide-y divide-border overflow-hidden rounded-md border border-border bg-card">
          <AnimatePresence initial={false}>
            {jobs.map((j, i) => (
              <motion.li
                key={j.id}
                layout
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, delay: i * 0.02 }}
              >
                <BlurFade inView inViewMargin="-10%" delay={0.04 + i * 0.03}>
                  <JobRow job={j} />
                </BlurFade>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}

function JobRow({ job }: { job: (typeof JOBS)[number] }) {
  return (
    <article
      className={cn(
        "group grid grid-cols-1 gap-4 px-5 py-5 sm:grid-cols-[1.4fr_1fr_auto] sm:items-center sm:gap-6",
        "transition-colors hover:bg-background",
      )}
    >
      <div>
        <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
          <span>{job.co}</span>
          <span aria-hidden className="h-1 w-1 rounded-full bg-muted-foreground/60" />
          <span>{job.loc}</span>
          {job.remote ? (
            <Badge
              variant="outline"
              className="rounded-sm border-[color:var(--design-accent)] px-1.5 py-0 font-mono text-[9.5px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase"
            >
              remote
            </Badge>
          ) : null}
        </div>
        <h3 className="mt-2 font-display text-lg font-semibold tracking-[-0.01em] text-foreground">
          {job.role}
        </h3>
        <ul className="mt-2 flex flex-wrap items-center gap-1.5">
          {job.stack.map((s) => (
            <li
              key={s}
              className="rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[10px] tracking-[0.04em] text-foreground/80"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-col sm:gap-1">
        <div>
          <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
            level
          </span>
          <p className="mt-1 font-mono text-[12.5px] text-foreground">
            {job.level}
          </p>
        </div>
        <div>
          <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
            comp
          </span>
          <p className="mt-1 font-mono text-[12.5px] text-foreground tabular-nums">
            {job.comp}
          </p>
        </div>
      </div>

      <div className="flex sm:justify-end">
        <Link
          href="#"
          className={cn(
            "inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5",
            "font-mono text-[11.5px] tracking-[0.18em] text-foreground uppercase",
            "transition-colors group-hover:border-[color:var(--design-accent)] group-hover:text-[color:var(--design-accent)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
          )}
        >
          Apply
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
            {"\u2192"}
          </span>
        </Link>
      </div>
    </article>
  );
}
