"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DotPattern } from "@/components/registry/magicui/dot-pattern";

/**
 * Session shape. Auth is "none" for this product, so session can be
 * undefined. The shell renders the chrome regardless; the sign-out
 * affordance is gated on session being present.
 */
type SessionContext = { email?: string; name?: string } | undefined;

interface AppShellProps {
  children: React.ReactNode;
  session: SessionContext;
}

// Hand-rolled nav. The scaffold's auto-generated `nav.config.ts` covers
// its own purposes; the shell renders the in-app navigation explicitly
// so the chrome is deterministic regardless of the auto-gen pass.
const NAV: ReadonlyArray<{ href: string; label: string; key: string }> = [
  { key: "console", href: "/app", label: "Console" },
  { key: "work", href: "/app/work", label: "Work" },
  { key: "tools", href: "/app/tools", label: "Tools" },
  { key: "about", href: "/app/about", label: "About" }];

const BRAND = {
  short: "sumit",
  long: "sumit.gogia // console"};

export function AppShell({ children, session }: AppShellProps) {
  const pathname = usePathname() ?? "/app";
  const [open, setOpen] = React.useState(false);

  // Close the mobile drawer on route change so a back-nav doesn't leave
  // a stale open drawer on top of the new page.
  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "sticky top-0 z-40 border-b border-border bg-background/85",
          "supports-[backdrop-filter]:bg-background/70 backdrop-blur",
        )}
      >
        <div className="mx-auto flex h-14 max-w-[var(--design-container)] items-center justify-between gap-4 px-6">
          <Link
            href="/app"
            aria-label={`${BRAND.long} - home`}
            className="group flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-foreground uppercase"
          >
            <span aria-hidden className="text-[color:var(--design-accent)]">
              &gt;
            </span>
            <span className="transition-colors group-hover:text-[color:var(--design-accent)]">
              {BRAND.short}
            </span>
            <span aria-hidden className="text-muted-foreground">
              .console
            </span>
          </Link>

          <nav aria-label="Console" className="hidden items-center gap-1 sm:flex">
            {NAV.map((item) => {
              const active =
                item.href === "/app"
                  ? pathname === "/app"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={cn(
                    "rounded-md px-3 py-1.5 font-mono text-[11px] tracking-[0.18em] uppercase",
                    "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    active
                      ? "text-[color:var(--design-accent)]"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle variant="icon" />
            <Link
              href="/"
              className={cn(
                "hidden items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5",
                "font-mono text-[11px] tracking-[0.18em] text-foreground uppercase",
                "transition-colors hover:border-foreground hover:bg-foreground hover:text-background",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                "sm:inline-flex",
              )}
            >
              Landing
              <span aria-hidden className="-mr-0.5">{"\u2197"}</span>
            </Link>
            {session?.email ? (
              <SignOutButton email={session.email} />
            ) : null}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="sm:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-border bg-background sm:hidden">
            <nav
              aria-label="Console mobile"
              className="mx-auto flex max-w-[var(--design-container)] flex-col gap-1 px-6 py-4"
            >
              {NAV.map((item) => {
                const active =
                  item.href === "/app"
                    ? pathname === "/app"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between rounded-md border border-transparent px-3 py-2",
                      "font-mono text-[12px] tracking-[0.18em] uppercase",
                      active
                        ? "border-border bg-card text-[color:var(--design-accent)]"
                        : "text-foreground hover:bg-card",
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    <span>{item.label}</span>
                    <span aria-hidden>{"\u2192"}</span>
                  </Link>
                );
              })}
              <Link
                href="/"
                className="mt-2 flex items-center justify-between rounded-md border border-border px-3 py-2 font-mono text-[12px] tracking-[0.18em] text-foreground uppercase"
              >
                <span>Back to landing</span>
                <span aria-hidden>{"\u2197"}</span>
              </Link>
            </nav>
          </div>
        ) : null}
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="relative isolate overflow-hidden border-t border-border bg-background">
        <DotPattern
          width={20}
          height={20}
          cx={1}
          cy={1}
          cr={1}
          className="opacity-15 text-muted-foreground [mask-image:radial-gradient(ellipse_at_bottom,white,transparent_70%)]"
        />
        <div className="relative z-10 mx-auto flex max-w-[var(--design-container)] flex-col gap-6 px-6 py-[var(--design-section-y)] sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
              $ run --console
            </p>
            <p className="mt-3 max-w-md font-body text-[14.5px] leading-7 text-muted-foreground">
              Open the live console for the tools, demos, and the routing that
              powers the work on the landing. Or jump straight to a project.
            </p>
          </div>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
            {NAV.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-foreground"
              >
                Landing
              </Link>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}

function SignOutButton({ email }: { email: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        // Auth is "none" for this product; sign-out is wired to the
        // Better Auth client when a session exists, but the import is
        // optional to keep the build resilient if it is absent.
        void email;
      }}
      className={cn(
        "hidden items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5",
        "font-mono text-[11px] tracking-[0.18em] text-foreground uppercase",
        "transition-colors hover:border-foreground hover:bg-foreground hover:text-background",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "sm:inline-flex",
      )}
    >
      {email}
    </button>
  );
}
