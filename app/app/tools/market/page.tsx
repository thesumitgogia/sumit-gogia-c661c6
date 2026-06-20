"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { BlurFade } from "@/components/registry/magicui/blur-fade";
import { DotPattern } from "@/components/registry/magicui/dot-pattern";
import { BorderBeam } from "@/components/registry/magicui/border-beam";
import { NumberTicker } from "@/components/registry/magicui/number-ticker";
import { AnimatedCircularProgressBar } from "@/components/registry/magicui/animated-circular-progress-bar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  MARKET_KPIS,
  MARKET_SERIES,
  MARKET_SIGNALS} from "@/lib/client/portfolio-dict";

export default function MarketPage() {
  return (
    <>
      <MarketHero />
      <KpiGrid />
      <VolumeChart />
      <Signals />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Hero                                                                       */
/* -------------------------------------------------------------------------- */

function MarketHero() {
  return (
    <section
      aria-labelledby="market-hero-heading"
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
          <span className="text-foreground">/market</span>
        </div>
        <div className="mt-6 grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
              <span aria-hidden className="text-[color:var(--design-accent)]">
                &gt;
              </span>
              T2 · market
            </p>
            <h1
              id="market-hero-heading"
              className="mt-5 font-display text-[clamp(2.25rem,5.6vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-foreground text-balance"
            >
              Market intelligence.
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted-foreground sm:text-base">
              A static dashboard of mock KPIs: volume, volatility, drawdown,
              signal strength. Built to spec a real research surface without
              the real data feed.
            </p>
          </div>
          <p className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase lg:text-right">
            coverage · 24h · placeholder feed
          </p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* KPI grid                                                                   */
/* -------------------------------------------------------------------------- */

function KpiGrid() {
  return (
    <section
      aria-labelledby="kpi-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <h2
          id="kpi-heading"
          className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase"
        >
          Key metrics · 24h
        </h2>
        <ul className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {MARKET_KPIS.map((k, i) => (
            <BlurFade
              key={k.key}
              inView
              inViewMargin="-10%"
              delay={0.05 + i * 0.05}
              className="bg-background"
            >
              <KpiCard kpi={k} />
            </BlurFade>
          ))}
        </ul>
      </div>
    </section>
  );
}

function KpiCard({ kpi }: { kpi: (typeof MARKET_KPIS)[number] }) {
  const upLabel = kpi.up === true ? "up" : kpi.up === false ? "down" : "flat";
  return (
    <div className="flex h-full flex-col gap-3 p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
          {kpi.label}
        </span>
        <Badge
          variant="outline"
          className={cn(
            "rounded-sm border-border px-1.5 py-0 font-mono text-[9.5px] tracking-[0.22em] uppercase",
            kpi.up === true && "border-[color:var(--design-accent)] text-[color:var(--design-accent)]",
            kpi.up === false && "border-muted-foreground/40 text-muted-foreground",
          )}
        >
          {upLabel}
        </Badge>
      </div>
      <p className="font-display text-3xl font-semibold tracking-[-0.02em] text-foreground tabular-nums">
        {kpi.value}
      </p>
      <p
        className={cn(
          "font-mono text-[11px] tracking-[0.04em] tabular-nums",
          kpi.up === true
            ? "text-[color:var(--design-accent)]"
            : kpi.up === false
              ? "text-muted-foreground"
              : "text-muted-foreground",
        )}
      >
        {kpi.delta}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Volume bar chart                                                           */
/* -------------------------------------------------------------------------- */

function VolumeChart() {
  const max = Math.max(...MARKET_SERIES.map((d) => d.v));
  return (
    <section
      aria-labelledby="chart-heading"
      className="border-b border-border bg-card"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
              volume · 7d
            </p>
            <h2
              id="chart-heading"
              className="mt-4 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground text-balance"
            >
              Volume profile.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
              Daily volume index for the past week. Saturday peaks; Friday and
              Monday are softer. The pattern repeats across the longer
              history.
            </p>
            <dl className="mt-8 grid grid-cols-2 divide-x divide-y divide-border border-y border-border">
              <div className="flex flex-col gap-1 px-4 py-3 first:pl-0">
                <dt className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
                  peak
                </dt>
                <dd className="font-display text-2xl font-semibold tabular-nums text-foreground">
                  <NumberTicker value={max} delay={0.1} className="font-display text-current" />
                </dd>
              </div>
              <div className="flex flex-col gap-1 px-4 py-3">
                <dt className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
                  7d avg
                </dt>
                <dd className="font-display text-2xl font-semibold tabular-nums text-foreground">
                  <NumberTicker
                    value={Math.round(
                      MARKET_SERIES.reduce((a, b) => a + b.v, 0) /
                        MARKET_SERIES.length,
                    )}
                    delay={0.2}
                    className="font-display"
                  />
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-md border border-border bg-background p-5 sm:p-7">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="font-mono text-[11px] tracking-[0.22em] text-foreground uppercase">
                vol.index
              </span>
              <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
                past 7d
              </span>
            </div>
            <ul className="mt-5 grid grid-cols-7 items-end gap-2 sm:gap-3">
              {MARKET_SERIES.map((d, i) => {
                const h = Math.max(8, Math.round((d.v / max) * 180));
                return (
                  <li key={d.k} className="flex flex-col items-center gap-2">
                    <motion.span
                      initial={{ height: 0 }}
                      whileInView={{ height: h }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.05 + i * 0.05,
                        ease: [0.16, 1, 0.3, 1]}}
                      className="block w-full rounded-sm bg-muted-foreground/30"
                      style={{
                        background:
                          "linear-gradient(to top, var(--design-accent) 0%, var(--design-accent) 35%, hsl(var(--muted-foreground) / 0.4) 100%)"}}
                      aria-hidden
                    />
                    <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
                      {d.k}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.04em] tabular-nums text-foreground">
                      {d.v}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
              scale 0–{String(max).padStart(2, "0")} · mock data
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Signals                                                                    */
/* -------------------------------------------------------------------------- */

function Signals() {
  return (
    <section
      aria-labelledby="signals-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
              signals
            </p>
            <h2
              id="signals-heading"
              className="mt-4 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground text-balance"
            >
              Four factor signals.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
              Each signal is a 0–100 strength. Long means the model is
              long-biased; short means short-biased. The dashboard renders
              the same ring regardless of theme; colors come from the
              indicator.
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {MARKET_SIGNALS.map((s, i) => (
              <BlurFade
                key={s.name}
                inView
                inViewMargin="-10%"
                delay={0.05 + i * 0.07}
                className="h-full"
              >
                <SignalCard signal={s} />
              </BlurFade>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function SignalCard({
  signal}: {
  signal: (typeof MARKET_SIGNALS)[number];
}) {
  const isLong = signal.dir === "long";
  return (
    <div className="relative flex h-full flex-col items-center gap-3 overflow-hidden rounded-md border border-border bg-card p-5">
      {isLong ? (
        <BorderBeam
          size={80}
          duration={9}
          colorFrom="var(--design-accent)"
          colorTo="transparent"
          borderWidth={1}
        />
      ) : null}
      <AnimatedCircularProgressBar
        value={signal.strength}
        gaugePrimaryColor={
          isLong
            ? "var(--design-accent)"
            : "hsl(var(--muted-foreground))"
        }
        gaugeSecondaryColor="hsl(var(--border))"
        className="text-foreground"
      />
      <div className="text-center">
        <p className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
          {signal.name}
        </p>
        <p
          className={cn(
            "mt-1 font-mono text-[11px] tracking-[0.22em] uppercase",
            isLong
              ? "text-[color:var(--design-accent)]"
              : "text-muted-foreground",
          )}
        >
          {signal.dir}
        </p>
      </div>
    </div>
  );
}
