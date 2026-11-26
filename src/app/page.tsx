import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3, CalendarDays, UsersRound, CircleDollarSign } from "lucide-react";

const capabilities = [
  {
    icon: Clock3,
    title: "Attendance & Shifts",
    description:
      "Live clock-in tracking, daily shift timelines, weekly timesheets, and regularization workflows.",
  },
  {
    icon: CalendarDays,
    title: "Time Off & Approvals",
    description:
      "Transparent leave balances, one-click request submission, and instant manager approval queues.",
  },
  {
    icon: UsersRound,
    title: "People Directory",
    description:
      "Unified employee profiles, onboarding checklists, department structures, and role permissions.",
  },
  {
    icon: CircleDollarSign,
    title: "Payroll Ledger",
    description:
      "Structured salary components, automated payslip generation, and clear disbursement tracking.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--rule)] bg-[var(--bg)]/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 lg:px-8">
          <Link href="/" className="flex items-baseline gap-2.5">
            <span className="font-display text-[24px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
              Dayflow
            </span>
            <span className="hidden sm:inline text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              People Operations
            </span>
          </Link>

          <nav className="flex items-center gap-3 sm:gap-5">
            <Link
              href="/sign-in"
              className="text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)] transition-colors duration-150 ease-[var(--ease-out)]"
            >
              Sign in
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--ink)] px-5 text-sm font-semibold text-[var(--on-ink)] transition-[transform,opacity] duration-150 ease-[var(--ease-out)] hover:opacity-90 active:scale-[0.97]"
            >
              Open workspace
              <ArrowRight className="size-4" />
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-[1200px] px-6 pt-16 pb-20 lg:px-8 lg:pt-24 lg:pb-28">
          <div className="max-w-3xl space-y-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Human Resource Management System
            </p>
            <h1 className="font-display text-[clamp(44px,6vw,76px)] font-[var(--display-weight)] leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
              Every workday, <span className="italic font-normal">perfectly aligned</span>.
            </h1>
            <p className="max-w-[580px] text-lg leading-relaxed text-[var(--muted)]">
              A calm, structured workspace for people operations. Track attendance, manage time off,
              align teams, and run payroll without spreadsheet clutter.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/sign-in"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--ink)] px-7 text-sm font-semibold text-[var(--on-ink)] transition-[transform,opacity] duration-150 ease-[var(--ease-out)] hover:opacity-90 active:scale-[0.97]"
              >
                Sign in to workspace
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/signup"
                className="inline-flex h-12 items-center rounded-full border border-[var(--rule)] px-7 text-sm font-semibold text-[var(--ink)] transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--surface-hover)] active:scale-[0.97]"
              >
                Create account
              </Link>
            </div>
          </div>

          {/* Editorial Product Preview Frame */}
          <div className="mt-16 border-t border-[var(--rule-strong)] pt-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 border-b border-[var(--rule)] pb-8">
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                  Shift Tracking
                </span>
                <p className="font-display text-4xl font-[var(--display-weight)] tabular-nums text-[var(--ink)]">
                  98.4%
                </p>
                <p className="text-sm text-[var(--muted)]">
                  On-time attendance across engineering &amp; operations
                </p>
              </div>
              <div className="space-y-1.5 md:border-l md:border-[var(--rule)] md:pl-8">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                  Approval Turnaround
                </span>
                <p className="font-display text-4xl font-[var(--display-weight)] tabular-nums text-[var(--ink)]">
                  &lt; 2 hrs
                </p>
                <p className="text-sm text-[var(--muted)]">
                  Unified leave and attendance regularization queue
                </p>
              </div>
              <div className="space-y-1.5 md:border-l md:border-[var(--rule)] md:pl-8">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                  Payroll Cycle
                </span>
                <p className="font-display text-4xl font-[var(--display-weight)] tabular-nums text-[var(--ok-text)]">
                  Verified
                </p>
                <p className="text-sm text-[var(--muted)] flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-[var(--ok-fill)] shrink-0" />
                  Automated structures &amp; tax deductions
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="mx-auto max-w-[1200px] px-6 pb-24 lg:px-8">
          <div className="border-t border-[var(--rule-strong)] pt-10">
            <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="font-display text-3xl font-[var(--display-weight)] tracking-[-0.02em] text-[var(--ink)]">
                Built for clarity across every HR workflow
              </h2>
              <span className="text-xs font-medium text-[var(--muted)]">
                Role-aware for Employees, Managers, HR &amp; Admins
              </span>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {capabilities.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex flex-col gap-3 border-t border-[var(--rule)] pt-5"
                  >
                    <div className="flex items-center gap-2.5 text-[var(--accent)]">
                      <Icon className="size-4" strokeWidth={1.8} />
                      <h3 className="text-sm font-semibold text-[var(--ink)]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--muted)]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--rule)] py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center lg:px-8">
          <div className="flex items-baseline gap-2.5">
            <span className="font-display text-lg font-semibold text-[var(--ink)]">
              Dayflow
            </span>
            <span className="text-xs text-[var(--muted)]">
              People operations platform
            </span>
          </div>
          <div className="flex items-center gap-6 text-xs text-[var(--muted)]">
            <Link href="/sign-in" className="hover:text-[var(--ink)] transition-colors">
              Sign in
            </Link>
            <Link href="/signup" className="hover:text-[var(--ink)] transition-colors">
              Sign up
            </Link>
            <Link href="/dashboard" className="hover:text-[var(--ink)] transition-colors">
              Dashboard
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
