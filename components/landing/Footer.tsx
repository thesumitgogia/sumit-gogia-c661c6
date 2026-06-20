import Link from "next/link";

const NAV: { label: string; href: string }[] = [
  { label: "Work", href: "/app" },
  { label: "About", href: "/app/about" },
  { label: "Tools", href: "/app/tools" },
  { label: "Contact", href: "/app/contact" }];

const LEGAL: { label: string; href: string }[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" }];

function buildHash() {
  // Deterministic per-render: avoids the Date.now() hydration trap.
  // Stable string for the visible build line.
  return "sg.2024.q4.001";
}

export function Footer() {
  const year = 2024;
  return (
    <footer className="border-t border-[color:var(--design-rule)] bg-background">
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-14 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="font-mono text-[0.7rem] uppercase tracking-[0.32em] text-[color:var(--design-ink)]"
            >
              SG<span className="text-[color:var(--design-tertiary)]">.</span>
            </Link>
            <p className="mt-4 max-w-sm font-display text-xl leading-snug text-[color:var(--design-ink)] sm:text-2xl">
              MEAN-stack craft, Agentic AI experiments. Based in Bengaluru.
            </p>
          </div>
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.32em] text-[color:var(--design-secondary)]">
              Site
            </p>
            <ul className="mt-4 space-y-2">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="text-sm text-[color:var(--design-ink)] hover:text-[color:var(--design-tertiary)]"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.32em] text-[color:var(--design-secondary)]">
              Legal
            </p>
            <ul className="mt-4 space-y-2">
              {LEGAL.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-[color:var(--design-ink)] hover:text-[color:var(--design-tertiary)]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[color:var(--design-rule)] pt-6 font-mono text-[0.7rem] uppercase tracking-[0.28em] text-[color:var(--design-secondary)]">
          <span>© {year} Sumit Gogia. All rights reserved.</span>
          <span className="tabular-nums">build · {buildHash()}</span>
        </div>
      </div>
    </footer>
  );
}
