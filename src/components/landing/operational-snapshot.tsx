import { CheckCircle2 } from "lucide-react";

export function OperationalSnapshot() {
  return (
    <section
      aria-label="Operational snapshot"
      className="mx-auto max-w-[1200px] px-6 pb-20 lg:px-8"
    >
      <div className="border-t border-[var(--rule-strong)] pt-8">
        <div className="mb-4 flex items-center justify-between">
          <span className="type-eyebrow text-[var(--muted)]">Operational snapshot</span>
          <span className="text-[11px] text-[var(--muted)]">Illustrative workspace view</span>
        </div>

        <div className="grid grid-cols-1 gap-8 border-b border-[var(--rule)] pb-8 md:grid-cols-3">
          <div className="space-y-1.5">
            <span className="type-eyebrow text-[var(--muted)]">Shift tracking</span>
            <p className="font-display text-4xl sm:text-5xl font-[var(--display-weight)] tabular-nums text-[var(--ink)]">
              9h 00m
            </p>
            <p className="text-sm text-[var(--muted)]">
              Daily shift timeline with live clock-in, break window, and regularization logs
            </p>
          </div>

          <div className="space-y-1.5 md:border-l md:border-[var(--rule)] md:pl-8">
            <span className="type-eyebrow text-[var(--muted)]">Leave categories</span>
            <p className="font-display text-4xl sm:text-5xl font-[var(--display-weight)] tabular-nums text-[var(--ink)]">
              4 types
            </p>
            <p className="text-sm text-[var(--muted)]">
              Paid, sick, casual, and unpaid balances tracked with manager approvals
            </p>
          </div>

          <div className="space-y-1.5 md:border-l md:border-[var(--rule)] md:pl-8">
            <span className="type-eyebrow text-[var(--muted)]">Payroll ledger</span>
            <p className="font-display text-4xl sm:text-5xl font-[var(--display-weight)] tabular-nums text-[var(--ok-text)]">
              Structured
            </p>
            <p className="text-sm text-[var(--muted)] flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-[var(--ok-fill)] shrink-0" aria-hidden="true" />
              Salary components, deductions, and payslip status tracking
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
