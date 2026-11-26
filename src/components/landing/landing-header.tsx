import Link from "next/link";
import { ArrowRight } from "lucide-react";

const navLinks = [
  { label: "Workflow", href: "#workday" },
  { label: "Workspace", href: "#workspace" },
  { label: "Roles", href: "#roles" },
  { label: "FAQ", href: "#faq" },
];

export function LandingHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--rule)] bg-[var(--bg)]/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 lg:px-8">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-baseline gap-2.5">
            <span className="font-display text-[24px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
              Dayflow
            </span>
            <span className="hidden sm:inline text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              People Operations
            </span>
          </Link>

          <nav aria-label="Landing sections" className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium text-[var(--muted)] hover:text-[var(--ink)] transition-colors duration-150 ease-[var(--ease-out)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <nav aria-label="Workspace actions" className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/sign-in"
            className="text-[13px] sm:text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)] transition-colors duration-150 ease-[var(--ease-out)]"
          >
            Sign in
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--ink)] px-5 text-[13px] sm:text-sm font-semibold text-[var(--on-ink)] transition-[transform,opacity] duration-150 ease-[var(--ease-out)] hover:opacity-90 active:scale-[0.97]"
          >
            Open workspace
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
