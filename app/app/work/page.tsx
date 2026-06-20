"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { BlurFade } from "@/components/registry/magicui/blur-fade";
import { MagicCard } from "@/components/registry/magicui/magic-card";
import { DotPattern } from "@/components/registry/magicui/dot-pattern";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { PROJECTS } from "@/lib/client/portfolio-dict";

type FilterKey = "all" | "active" | "shipped" | "ai" | "backend" | "frontend";

const FILTERS: ReadonlyArray<{ key: FilterKey; label: string }> = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "shipped", label: "Shipped" },
  { key: "ai", label: "AI" },
  { key: "backend", label: "Backend" },
  { key: "frontend", label: "Frontend" }];

const AI_TAGS = new Set([
  "PyTorch",
  "LangChain",
  "Multi-agent",
  "RAG",
  "Embeddings",
  "Tool-use",
  "ONNX"]);
const BACKEND_TAGS = new Set([
  "NestJS",
  "Node.js",
  "MongoDB",
  "GraphQL",
  "Postgres",
  "Redis",
  "FastAPI",
  "Rust",
  "WebAssembly",
  "TypeScript",
  "Python",
  "Go",
  "Kubernetes"]);
const FRONTEND_TAGS = new Set(["Angular", "RxJS", "Signals", "Next.js", "Tailwind", "Storybook", "SCSS"]);

function matchesDomain(stack: ReadonlyArray<string>, key: FilterKey): boolean {
  if (key === "all") return true;
  if (key === "active" || key === "shipped") return true;
  if (key === "ai") return stack.some((s) => AI_TAGS.has(s));
  if (key === "backend") return stack.some((s) => BACKEND_TAGS.has(s));
  if (key === "frontend") return stack.some((s) => FRONTEND_TAGS.has(s));
  return true;
}

function matchesStatus(
  status: string,
  key: FilterKey,
): boolean {
  if (key === "all" || key === "ai" || key === "backend" || key === "frontend") return true;
  if (key === "active") return status === "active";
  if (key === "shipped") return status === "shipped";
  return true;
}

export default function WorkIndexPage() {
  const [filter, setFilter] = React.useState<FilterKey>("all");

  const filtered = React.useMemo(
    () =>
      PROJECTS.filter(
        (p) => matchesDomain(p.stack, filter) && matchesStatus(p.status, filter),
      ),
    [filter],
  );

  return (
    <>
      <WorkHero count={PROJECTS.length} />
      <FilterBand
        active={filter}
        onChange={setFilter}
        counts={countByFilter(PROJECTS)}
      />
      <WorkGrid projects={filtered} active={filter} />
      <CTA />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Hero                                                                       */
/* -------------------------------------------------------------------------- */

function WorkHero({ count }: { count: number }) {
  return (
    <section
      aria-labelledby="work-hero-heading"
      className="relative isolate overflow-hidden border-b border-border bg-background"
    >
      <DotPattern
        width={20}
        height={20}
        cx={1}
        cy={1}
        cr={1}
        className="opacity-20 text-muted-foreground [mask-image:radial-gradient(ellipse_at_top_right,white,transparent_65%)]"
      />
      <div className="relative z-10 mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <BlurFade delay={0.05} duration={0.5}>
              <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
                <span aria-hidden className="text-[color:var(--design-accent)]">
                  &gt;
                </span>
                $ ls /work --long
              </p>
            </BlurFade>
            <h1
              id="work-hero-heading"
              className="mt-6 font-display text-[clamp(2.25rem,5.6vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-foreground text-balance"
            >
              Every project. One index.
            </h1>
            <BlurFade delay={0.15} duration={0.55}>
              <p className="mt-5 max-w-xl text-[15px] leading-7 text-muted-foreground sm:text-base">
                Six builds, the last three still in motion. Each one has a
                stack manifest, a one-sentence read on the architecture, and a
                long-form page if you want the architecture notes.
              </p>
            </BlurFade>
          </div>

          <BlurFade delay={0.2} duration={0.55}>
            <dl className="grid grid-cols-2 divide-x divide-y divide-border border-y border-border">
              {[
                { k: "indexed", v: count },
                { k: "active", v: PROJECTS.filter((p) => p.status === "active").length },
                { k: "shipped", v: PROJECTS.filter((p) => p.status === "shipped").length },
                { k: "domains", v: 4 }].map((row) => (
                <div
                  key={row.k}
                  className="flex flex-col gap-1 px-4 py-3 first:pl-0"
                >
                  <dt className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
                    {row.k}
                  </dt>
                  <dd className="font-display text-2xl font-semibold tabular-nums text-foreground">
                    {String(row.v).padStart(2, "0")}
                  </dd>
                </div>
              ))}
            </dl>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Filter band                                                                */
/* -------------------------------------------------------------------------- */

interface Counts {
  all: number;
  active: number;
  shipped: number;
  ai: number;
  backend: number;
  frontend: number;
}

function countByFilter(projects: typeof PROJECTS): Counts {
  const out: Counts = {
    all: projects.length,
    active: 0,
    shipped: 0,
    ai: 0,
    backend: 0,
    frontend: 0};
  for (const p of projects) {
    if (p.status === "active") out.active += 1;
    if (p.status === "shipped") out.shipped += 1;
    if (p.stack.some((s) => AI_TAGS.has(s))) out.ai += 1;
    if (p.stack.some((s) => BACKEND_TAGS.has(s))) out.backend += 1;
    if (p.stack.some((s) => FRONTEND_TAGS.has(s))) out.frontend += 1;
  }
  return out;
}

function FilterBand({
  active,
  onChange,
  counts}: {
  active: FilterKey;
  onChange: (k: FilterKey) => void;
  counts: Counts;
}) {
  return (
    <section
      aria-labelledby="filter-heading"
      className="sticky top-14 z-30 border-b border-border bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-3 lg:px-10">
        <h2 id="filter-heading" className="sr-only">
          Filter projects
        </h2>
        <div
          role="tablist"
          aria-label="Project filters"
          className="-mx-1 flex items-center gap-1 overflow-x-auto px-1"
        >
          {FILTERS.map((f) => {
            const on = active === f.key;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => onChange(f.key)}
                className={cn(
                  "group inline-flex shrink-0 items-center gap-2 rounded-md border border-transparent px-3 py-1.5",
                  "font-mono text-[11px] tracking-[0.18em] uppercase",
                  "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  on
                    ? "border-[color:var(--design-accent)] text-[color:var(--design-accent)]"
                    : "text-muted-foreground hover:border-border hover:text-foreground",
                )}
              >
                {f.label}
                <span
                  className={cn(
                    "rounded-sm border px-1 py-0 text-[9.5px] tabular-nums",
                    on
                      ? "border-[color:var(--design-accent)] text-[color:var(--design-accent)]"
                      : "border-border text-muted-foreground group-hover:text-foreground",
                  )}
                >
                  {counts[f.key]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Grid                                                                       */
/* -------------------------------------------------------------------------- */

function WorkGrid({
  projects,
  active}: {
  projects: typeof PROJECTS;
  active: FilterKey;
}) {
  return (
    <section
      aria-labelledby="grid-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <h2 id="grid-heading" className="sr-only">
          Project grid
        </h2>

        {projects.length === 0 ? (
          <EmptyState />
        ) : (
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <BlurFade
                key={p.slug}
                inView
                inViewMargin="-10%"
                delay={0.05 + (i % 3) * 0.06}
                className="h-full"
              >
                <motion.li
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <ProjectCard project={p} />
                </motion.li>
              </BlurFade>
            ))}
          </ul>
        )}

        <ActiveFilterLabel active={active} />
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: (typeof PROJECTS)[number] }) {
  return (
    <MagicCard
      gradientSize={220}
      gradientColor="var(--design-accent)"
      gradientFrom="var(--design-accent)"
      gradientTo="var(--design-ink)"
      gradientOpacity={0.12}
      className="h-full"
    >
      <Link
        href={`/app/work/${project.slug}`}
        className="group flex h-full flex-col justify-between gap-6 rounded-md border border-border bg-card p-6 transition-colors hover:border-foreground/40 text-[color:var(--design-ink)]"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
            /{project.slug.split("-")[0]}
          </span>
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

        <div>
          <h3 className="font-display text-2xl font-semibold leading-[1.1] tracking-[-0.02em] text-foreground">
            {project.name}
          </h3>
          <p className="mt-2 text-[13.5px] leading-6 text-muted-foreground">
            {project.summary}
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-border pt-4">
          <ul className="flex flex-wrap items-center gap-1.5">
            {project.stack.map((s) => (
              <li
                key={s}
                className="rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[10px] tracking-[0.04em] text-foreground/80"
              >
                {s}
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
            <span>{project.role}</span>
            <span className="flex items-center gap-1.5 text-foreground">
              {project.metric_value} {project.metric_unit}
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                {"→"}
              </span>
            </span>
          </div>
        </div>
      </Link>
    </MagicCard>
  );
}

function EmptyState() {
  return (
    <div className="grid place-items-center rounded-md border border-dashed border-border bg-card py-20 text-center">
      <div>
        <p className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
          0 results
        </p>
        <p className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-foreground">
          No projects match this filter.
        </p>
        <p className="mt-2 max-w-md text-[14px] leading-6 text-muted-foreground">
          The filter is exclusive. Loosen it — every project lives under
          &quot;All&quot;.
        </p>
      </div>
    </div>
  );
}

function ActiveFilterLabel({ active }: { active: FilterKey }) {
  const label = FILTERS.find((f) => f.key === active)?.label ?? "All";
  return (
    <p className="mt-6 font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
      filter: <span className="text-foreground">{label.toLowerCase()}</span>
    </p>
  );
}

/* -------------------------------------------------------------------------- */
/* CTA                                                                        */
/* -------------------------------------------------------------------------- */

function CTA() {
  return (
    <section
      aria-labelledby="work-cta-heading"
      className="relative border-b border-border bg-card"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="grid items-end gap-6 sm:grid-cols-[1.4fr_1fr]">
          <div>
            <BlurFade inView inViewMargin="-10%" delay={0.05}>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
                $ cat /work --archive
              </p>
            </BlurFade>
            <BlurFade inView inViewMargin="-10%" delay={0.1}>
              <h2
                id="work-cta-heading"
                className="mt-4 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground text-balance"
              >
                Older work, also shipped.
              </h2>
            </BlurFade>
          </div>
          <BlurFade inView inViewMargin="-10%" delay={0.15}>
            <p className="max-w-md text-[14.5px] leading-7 text-muted-foreground sm:text-right">
              A longer list of older builds is on request — the design system
              at Helix, an Angular monorepo migration, a few internal tools.
              Drop a line if the surface matters.
            </p>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}

// Keep Skeleton export happy if any future change imports it.
void Skeleton;
