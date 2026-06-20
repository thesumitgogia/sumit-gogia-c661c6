import * as React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DotPattern } from "@/components/registry/magicui/dot-pattern";
import { BorderBeam } from "@/components/registry/magicui/border-beam";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  PROJECTS,
  ALL_SLUGS,
  type ProjectSlug} from "@/lib/client/portfolio-dict";

// Static params for every known project slug. The Next runtime walks
// this list at build time and emits one HTML file per slug.
export function generateStaticParams() {
  return ALL_SLUGS.map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project not found" };
  }
  return {
    title: `${project.name} · work`,
    description: project.summary};
}

export default async function WorkDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    notFound();
  }

  const related = project.related
    .map((s) => PROJECTS.find((p) => p.slug === s))
    .filter((p): p is (typeof PROJECTS)[number] => Boolean(p));

  return (
    <article>
      <DetailHero project={project} />
      <DetailBody project={project} />
      <DetailMetrics project={project} />
      <DetailRelated projects={related} />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* Hero                                                                       */
/* -------------------------------------------------------------------------- */

function DetailHero({ project }: { project: (typeof PROJECTS)[number] }) {
  return (
    <section
      aria-labelledby="detail-heading"
      className="relative isolate overflow-hidden border-b border-border bg-background"
    >
      <DotPattern
        width={20}
        height={20}
        cx={1}
        cy={1}
        cr={1}
        className="opacity-20 text-muted-foreground [mask-image:radial-gradient(ellipse_at_top_left,white,transparent_60%)]"
      />
      <div className="relative z-10 mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
          <Link
            href="/app/work"
            className="border-b border-transparent transition-colors hover:border-foreground hover:text-foreground"
          >
            work
          </Link>
          <span aria-hidden>/</span>
          <span className="text-foreground">/{project.slug}</span>
        </div>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
              <span className="tabular-nums">{project.year}</span>
              <span aria-hidden className="h-1 w-1 rounded-full bg-muted-foreground/60" />
              <span>{project.role}</span>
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
            <h1
              id="detail-heading"
              className="mt-5 font-display text-[clamp(2.25rem,5.6vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-foreground text-balance"
            >
              {project.name}
            </h1>
            <p className="mt-5 max-w-2xl text-[16px] leading-7 text-foreground/90">
              {project.summary}
            </p>
          </div>

          <DetailCard project={project} />
        </div>
      </div>
    </section>
  );
}

function DetailCard({ project }: { project: (typeof PROJECTS)[number] }) {
  return (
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
            project.readme
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
          rev.{project.year}.{project?.slug?.length}
        </span>
      </div>
      <dl className="divide-y divide-border">
        {[
          { k: "year", v: project.year },
          { k: "role", v: project.role },
          { k: "status", v: project.status },
          { k: "metric", v: `${project.metric_value} ${project.metric_unit}` }].map((row) => (
          <div
            key={row.k}
            className="grid grid-cols-[6rem_1fr] items-baseline gap-3 px-4 py-2.5"
          >
            <dt className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
              {row.k}
            </dt>
            <dd className="font-mono text-[12.5px] text-foreground">
              {row.v}
            </dd>
          </div>
        ))}
      </dl>
      <div className="border-t border-border px-4 py-3">
        <p className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
          stack
        </p>
        <ul className="mt-2 flex flex-wrap items-center gap-1.5">
          {project.stack.map((s) => (
            <li
              key={s}
              className="rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[10px] tracking-[0.04em] text-foreground/80"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
      {project.links.length > 0 ? (
        <div className="border-t border-border px-4 py-3">
          <p className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
            links
          </p>
          <ul className="mt-2 flex flex-col gap-1">
            {project.links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="group inline-flex items-center gap-1.5 font-mono text-[12px] tracking-[0.04em] text-foreground transition-colors hover:text-[color:var(--design-accent)]"
                >
                  {l.label}
                  <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                    {l.href.startsWith("http") ? "↗" : "→"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Long body                                                                  */
/* -------------------------------------------------------------------------- */

function DetailBody({ project }: { project: (typeof PROJECTS)[number] }) {
  return (
    <section
      aria-labelledby="detail-body-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
              architecture notes
            </p>
            <h2
              id="detail-body-heading"
              className="mt-4 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground text-balance"
            >
              What it does, in plain text.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
              {project.role_long}
            </p>
          </div>

          <ol className="flex flex-col gap-5">
            {project.long.map((para, i) => (
              <li
                key={i}
                className="grid grid-cols-[2.25rem_1fr] items-start gap-4 border-t border-border pt-4 first:border-t-0 first:pt-0"
              >
                <span className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-[15px] leading-7 text-foreground/90">
                  {para}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Metrics                                                                    */
/* -------------------------------------------------------------------------- */

function DetailMetrics({ project }: { project: (typeof PROJECTS)[number] }) {
  return (
    <section
      aria-labelledby="metrics-heading"
      className="border-b border-border bg-card"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
              the number
            </p>
            <h2
              id="metrics-heading"
              className="mt-4 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground text-balance"
            >
              One number tells the story.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
              The metric the work was measured against. Pulled from the same
              eval harness the team ran in production. Not a vanity number.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-border border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex flex-col gap-2 px-4 py-5 first:pl-0 sm:py-6">
              <span className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
                value
              </span>
              <span className="font-display text-5xl font-semibold tracking-[-0.02em] text-foreground tabular-nums">
                {project.metric_value}
              </span>
            </div>
            <div className="flex flex-col gap-2 px-4 py-5 sm:py-6">
              <span className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
                unit
              </span>
              <span className="font-display text-2xl font-semibold text-foreground">
                {project.metric_unit}
              </span>
            </div>
            <div className="flex flex-col gap-2 px-4 py-5 sm:py-6">
              <span className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
                label
              </span>
              <span className="font-display text-2xl font-semibold text-foreground">
                {project.metric_label}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Related                                                                    */
/* -------------------------------------------------------------------------- */

function DetailRelated({
  projects}: {
  projects: ReadonlyArray<(typeof PROJECTS)[number]>;
}) {
  if (projects.length === 0) {
    return (
      <section
        aria-labelledby="related-heading"
        className="border-b border-border bg-background"
      >
        <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
          <p className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
            $ cd /work --back
          </p>
          <h2
            id="related-heading"
            className="mt-4 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-foreground text-balance"
          >
            Back to the full index.
          </h2>
          <Link
            href="/app/work"
            className="mt-4 inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.18em] text-foreground uppercase"
          >
            <span className="border-b border-transparent transition-colors hover:border-[color:var(--design-accent)]">
              See every project
            </span>
            <span aria-hidden>{"→"}</span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="related-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
              related builds
            </p>
            <h2
              id="related-heading"
              className="mt-4 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground text-balance"
            >
              Adjacent projects.
            </h2>
          </div>
          <Link
            href="/app/work"
            className="group hidden items-center gap-2 font-mono text-[12px] tracking-[0.18em] text-foreground uppercase sm:inline-flex"
          >
            <span className="border-b border-transparent transition-colors group-hover:border-[color:var(--design-accent)]">
              All projects
            </span>
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
              {"→"}
            </span>
          </Link>
        </div>

        <ul className="mt-8 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2">
          {projects.map((p) => (
            <li key={p.slug} className="bg-background">
              <Link
                href={`/app/work/${p.slug}`}
                className="group flex h-full flex-col gap-4 p-6 transition-colors hover: bg-[color:var(--design-accent)] text-[color:var(--design-accent-foreground)]"
              >
                <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
                  <span>/{p.slug.split("-")[0]}</span>
                  <span className="tabular-nums">{p.year}</span>
                </div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-foreground">
                  {p.name}
                </h3>
                <p className="text-[13.5px] leading-6 text-muted-foreground">
                  {p.summary}
                </p>
                <div className="flex items-center justify-between border-t border-border pt-3 font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
                  <span>{p.role}</span>
                  <span
                    aria-hidden
                    className="text-foreground transition-transform group-hover:translate-x-0.5"
                  >
                    open {"→"}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
