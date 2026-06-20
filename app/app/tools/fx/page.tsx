"use client";

import * as React from "react";
import Link from "next/link";
import { BlurFade } from "@/components/registry/magicui/blur-fade";
import { BorderBeam } from "@/components/registry/magicui/border-beam";
import { NumberTicker } from "@/components/registry/magicui/number-ticker";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { FX_RATES_USD, FX_SCENARIOS } from "@/lib/client/portfolio-dict";

const CURRENCIES = Object.keys((FX_RATES_USD) ?? {});

type ScenarioId = (typeof FX_SCENARIOS)[number]["id"];

function toQuotePerBase(base: string, quote: string): number {
  // Both rates are against USD. Convert via the cross rate.
  const rb = FX_RATES_USD[base] ?? 1;
  const rq = FX_RATES_USD[quote] ?? 1;
  return rq / rb;
}

function scenarioMultiplier(s: (typeof FX_SCENARIOS)[number], months: number) {
  // Simple compound: rate * (1 + drift)^months * (1 + vol * N(0,1)).
  // For deterministic output we use a seeded "shock" term instead of
  // a real RNG so the result is stable across renders.
  const base = 1 + s.drift;
  const monthsFactor = Math.pow(base, months);
  const seed = (s.id ?? "").charCodeAt(0) + months;
  const noise = Math.sin(seed) * 0.5 + Math.cos(seed * 0.7) * 0.5; // [-1, 1]
  return monthsFactor * (1 + s.vol * noise);
}

function formatMoney(value: number, currency: string): string {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2}).format(value);
  } catch {
    return `${value.toFixed(2)} ${currency}`;
  }
}

export default function FxSimulatorPage() {
  const [base, setBase] = React.useState<string>("USD");
  const [quote, setQuote] = React.useState<string>("EUR");
  const [amountStr, setAmountStr] = React.useState<string>("1000");
  const [scenario, setScenario] = React.useState<ScenarioId>("spot");
  const [months, setMonths] = React.useState<string>("12");
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    setHydrated(true);
  }, []);

  const amount = Number(amountStr);
  const monthN = Number(months);
  const amountValid = Number.isFinite(amount) && amount > 0;
  const monthsValid = Number.isFinite(monthN) && monthN >= 0 && monthN <= 60;

  const spot = base === quote ? 1 : toQuotePerBase(base, quote);
  const scen = FX_SCENARIOS.find((s) => s.id === scenario) ?? FX_SCENARIOS[0];
  const shock = scenarioMultiplier(scen, monthsValid ? monthN : 0);
  const projected = spot * shock;
  const projectedAmount = amountValid ? amount * projected : 0;
  const pnlPct = (shock - 1) * 100;

  return (
    <>
      <FxHero />
      <FxWorkbench
        base={base}
        quote={quote}
        amountStr={amountStr}
        scenario={scenario}
        months={months}
        amountValid={amountValid}
        monthsValid={monthsValid}
        projectedAmount={projectedAmount}
        spot={spot}
        projected={projected}
        pnlPct={pnlPct}
        hydrated={hydrated}
        onBase={setBase}
        onQuote={setQuote}
        onAmount={setAmountStr}
        onScenario={setScenario}
        onMonths={setMonths}
      />
      <FxHelp />
    </>
  );
}

function FxHero() {
  return (
    <section
      aria-labelledby="fx-hero-heading"
      className="relative isolate overflow-hidden border-b border-border bg-background"
    >
      <div className="relative z-10 mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
          <Link
            href="/app/tools"
            className="border-b border-transparent transition-colors hover:border-foreground hover:text-foreground"
          >
            tools
          </Link>
          <span aria-hidden>/</span>
          <span className="text-foreground">/fx</span>
        </div>
        <div className="mt-6 grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
              <span aria-hidden className="text-[color:var(--design-accent)]">
                &gt;
              </span>
              T1 · finance
            </p>
            <h1
              id="fx-hero-heading"
              className="mt-5 font-display text-[clamp(2.25rem,5.6vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-foreground text-balance"
            >
              FX simulator.
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted-foreground sm:text-base">
              A toy FX rate simulator for stress-testing pricing logic. Pick a
              base, a quote, an amount, and a scenario — the math is real,
              the data is mock.
            </p>
          </div>
          <p className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase lg:text-right">
            model · deterministic · seed-stable
          </p>
        </div>
      </div>
    </section>
  );
}

interface WorkbenchProps {
  base: string;
  quote: string;
  amountStr: string;
  scenario: ScenarioId;
  months: string;
  amountValid: boolean;
  monthsValid: boolean;
  projectedAmount: number;
  spot: number;
  projected: number;
  pnlPct: number;
  hydrated: boolean;
  onBase: (v: string) => void;
  onQuote: (v: string) => void;
  onAmount: (v: string) => void;
  onScenario: (v: ScenarioId) => void;
  onMonths: (v: string) => void;
}

function FxWorkbench(props: WorkbenchProps) {
  const {
    base,
    quote,
    amountStr,
    scenario,
    months,
    amountValid,
    monthsValid,
    projectedAmount,
    spot,
    projected,
    pnlPct,
    hydrated,
    onBase,
    onQuote,
    onAmount,
    onScenario,
    onMonths} = props;

  return (
    <section
      aria-labelledby="fx-workbench-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <h2 id="fx-workbench-heading" className="sr-only">
          Simulator inputs
        </h2>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <div className="rounded-md border border-border bg-card p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="font-mono text-[11px] tracking-[0.22em] text-foreground uppercase">
                inputs
              </span>
              <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
                4 fields
              </span>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <FieldRow label="Base currency" hint="The currency you hold">
                <Select value={base} onValueChange={onBase}>
                  <SelectTrigger className="w-full" data-testid="fx-base">
                    <SelectValue placeholder="Base" />
                  </SelectTrigger>
                  <SelectContent>
                    {CURRENCIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FieldRow>
              <FieldRow label="Quote currency" hint="The currency you convert to">
                <Select value={quote} onValueChange={onQuote}>
                  <SelectTrigger className="w-full" data-testid="fx-quote">
                    <SelectValue placeholder="Quote" />
                  </SelectTrigger>
                  <SelectContent>
                    {CURRENCIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FieldRow>
              <FieldRow label="Amount" hint={`In ${base}`}>
                <Input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="0.01"
                  value={amountStr}
                  onChange={(e) => onAmount(e.target.value)}
                  data-testid="fx-amount"
                  className="font-mono"
                />
              </FieldRow>
              <FieldRow label="Horizon (months)" hint="0 – 60">
                <Input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={60}
                  step={1}
                  value={months}
                  onChange={(e) => onMonths(e.target.value)}
                  data-testid="fx-months"
                  className="font-mono"
                />
              </FieldRow>
              <div className="sm:col-span-2">
                <span className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
                  scenario
                </span>
                <div
                  role="radiogroup"
                  aria-label="Scenario"
                  className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4"
                >
                  {FX_SCENARIOS.map((s) => {
                    const on = scenario === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => onScenario(s.id)}
                        className={cn(
                          "rounded-md border px-3 py-2 text-left",
                          "font-mono text-[11.5px] tracking-[0.04em] uppercase",
                          "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                          on
                            ? "border-[color:var(--design-accent)] bg-background text-[color:var(--design-accent)]"
                            : "border-border bg-background text-foreground hover:border-foreground",
                        )}
                        data-testid={`fx-scenario-${s.id}`}
                      >
                        {s.label}
                        <span className="mt-0.5 block font-mono text-[9.5px] tracking-[0.18em] text-muted-foreground normal-case">
                          drift {s.drift >= 0 ? "+" : ""}
                          {(s.drift * 100).toFixed(1)}% · vol{" "}
                          {(s.vol * 100).toFixed(0)}%
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <FxResult
            base={base}
            quote={quote}
            projectedAmount={projectedAmount}
            spot={spot}
            projected={projected}
            pnlPct={pnlPct}
            amountValid={amountValid}
            monthsValid={monthsValid}
            months={months}
            hydrated={hydrated}
          />
        </div>
      </div>
    </section>
  );
}

function FieldRow({
  label,
  hint,
  children}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <Label className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
          {label}
        </Label>
        {hint ? (
          <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
            {hint}
          </span>
        ) : null}
      </div>
      {children}
    </div>
  );
}

interface FxResultProps {
  base: string;
  quote: string;
  projectedAmount: number;
  spot: number;
  projected: number;
  pnlPct: number;
  amountValid: boolean;
  monthsValid: boolean;
  months: string;
  hydrated: boolean;
}

function FxResult(props: FxResultProps) {
  const {
    base,
    quote,
    projectedAmount,
    spot,
    projected,
    pnlPct,
    amountValid,
    monthsValid,
    months,
    hydrated} = props;

  const valid = amountValid && monthsValid;
  const pnl = projected - spot;

  return (
    <div
      className="relative overflow-hidden rounded-md border border-border bg-card"
      data-testid="fx-result"
    >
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
            result
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
          {valid ? "ok" : "invalid"}
        </span>
      </div>

      <div className="grid gap-px bg-border">
        <ResultRow k="spot rate" v={spot.toFixed(4)} unit={`${base}→${quote}`} />
        <ResultRow k="projected" v={projected.toFixed(4)} unit={`${base}→${quote}`} />
        <ResultRow
          k="delta"
          v={`${pnl >= 0 ? "+" : ""}${pnl.toFixed(4)}`}
          unit={`${(pnlPct).toFixed(2)}%`}
        />
      </div>

      <div className="border-t border-border px-5 py-6">
        <p className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
          projected amount
        </p>
        <p className="mt-2 font-display text-4xl font-semibold tracking-[-0.02em] text-foreground sm:text-5xl">
          {!hydrated ? (
            <Skeleton className="h-12 w-44" />
          ) : !valid ? (
            <span className="text-muted-foreground/60">—</span>
          ) : (
            <NumberTicker
              value={Math.round(projectedAmount)}
              startValue={0}
              delay={0.05}
              className="font-display tabular-nums text-current"
            />
          )}
        </p>
        <p className="mt-1 font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
          {valid
            ? `${formatMoney(projectedAmount, quote)} · horizon ${months}mo`
            : "Enter a positive amount and a 0–60 month horizon."}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-border px-4 py-3 font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
        <span>data · mock (usd base)</span>
        <Badge
          variant="outline"
          className={cn(
            "rounded-sm border-border px-1.5 py-0 font-mono text-[9.5px] tracking-[0.22em] uppercase",
            valid
              ? "border-[color:var(--design-accent)] text-[color:var(--design-accent)]"
              : "text-muted-foreground",
          )}
        >
          {valid ? "ready" : "waiting"}
        </Badge>
      </div>
    </div>
  );
}

function ResultRow({ k, v, unit }: { k: string; v: string; unit: string }) {
  return (
    <div className="grid grid-cols-[6rem_1fr_auto] items-center gap-3 bg-card px-4 py-2.5">
      <span className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
        {k}
      </span>
      <span className="font-mono text-[13px] tabular-nums text-foreground">
        {v}
      </span>
      <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
        {unit}
      </span>
    </div>
  );
}

function FxHelp() {
  return (
    <section
      aria-labelledby="fx-help-heading"
      className="border-b border-border bg-card"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
              how it works
            </p>
            <h2
              id="fx-help-heading"
              className="mt-4 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground text-balance"
            >
              The math is small but real.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
              The cross rate is derived from each currency&apos;s rate against
              USD. The scenario applies a per-month drift and a deterministic
              noise term to the cross rate. The projected amount is
              amount × projected_rate.
            </p>
          </div>
          <ul className="divide-y divide-border border-y border-border font-mono text-[12.5px]">
            {[
              { k: "cross rate", v: "quote_per_usd / base_per_usd" },
              { k: "horizon", v: "compounded per month" },
              { k: "noise", v: "sin + cos of (scenario_id + months), bounded to [-1, 1]" },
              { k: "deliverable", v: "no — toy simulator, no execution" }].map((row) => (
              <li
                key={row.k}
                className="grid grid-cols-[8rem_1fr] items-baseline gap-3 px-1 py-3"
              >
                <span className="text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
                  {row.k}
                </span>
                <span className="text-foreground/90">{row.v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
