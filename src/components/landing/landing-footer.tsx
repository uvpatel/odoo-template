import Link from "next/link";

export function LandingFooter() {
  return (
    <footer className="border-t border-[var(--rule)] py-10">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-12 sm:items-start">
          <div className="sm:col-span-6 space-y-2">
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-xl font-semibold text-[var(--ink)]">
                Dayflow
              </span>
              <span className="type-eyebrow text-[var(--muted)]">People Operations</span>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[var(--muted)]">
              Human Resource Management System for attendance tracking, time-off approvals,
              employee directories, and structured payroll.
            </p>
          </div>

          <div className="sm:col-span-3 space-y-2.5">
            <p className="type-eyebrow text-[var(--muted)]">Product</p>
            <ul className="space-y-1.5 text-xs text-[var(--muted)]">
              <li>
                <a href="#workday" className="hover:text-[var(--ink)] transition-colors">
                  Workday workflow
                </a>
              </li>
              <li>
                <a href="#workspace" className="hover:text-[var(--ink)] transition-colors">
                  Workspace preview
                </a>
              </li>
              <li>
                <a href="#roles" className="hover:text-[var(--ink)] transition-colors">
                  Role perspectives
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[var(--ink)] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-3 space-y-2.5">
            <p className="type-eyebrow text-[var(--muted)]">Workspace access</p>
            <ul className="space-y-1.5 text-xs text-[var(--muted)]">
              <li>
                <Link href="/sign-in" className="hover:text-[var(--ink)] transition-colors">
                  Sign in
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-[var(--ink)] transition-colors">
                  Sign up
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-[var(--ink)] transition-colors">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
