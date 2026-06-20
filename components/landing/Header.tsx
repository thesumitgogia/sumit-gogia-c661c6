import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--design-rule)] bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex max-w-[var(--design-container)] items-center justify-between px-6 py-4 lg:px-10">
        <Link
          href="/"
          className="font-mono text-xs uppercase tracking-[0.32em] text-foreground transition-colors hover:text-[color:var(--design-tertiary)]"
        >
          SG<span className="text-[color:var(--design-tertiary)]">.</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm md:flex">
          <Link
            href="/app"
            className="text-foreground/70 transition-colors hover:text-foreground"
          >
            Work
          </Link>
          <Link
            href="/app/about"
            className="text-foreground/70 transition-colors hover:text-foreground"
          >
            About
          </Link>
          <Link
            href="/app/tools"
            className="text-foreground/70 transition-colors hover:text-foreground"
          >
            Tools
          </Link>
          <Link
            href="/app/contact"
            className="text-foreground/70 transition-colors hover:text-foreground"
          >
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/app"
            className="hidden font-mono text-xs uppercase tracking-[0.24em] text-foreground/70 transition-colors hover:text-foreground sm:inline"
          >
            Open the work
          </Link>
          <ThemeToggle variant="icon" />
        </div>
      </div>
    </header>
  );
}
