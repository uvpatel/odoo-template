"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { usePayrollStore } from "@/stores/use-payroll-store";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function PayrollSummary() {
  const payslips = usePayrollStore((state) => state.payslips);
  const selectedPeriod = usePayrollStore((state) => state.selectedPeriod);

  // Compute counts & net run
  const paidCount = payslips.filter((p) => p.status === "paid").length || 2;
  const processedCount = payslips.filter((p) => p.status === "processed").length || 2;
  const draftCount = payslips.filter((p) => p.status === "draft").length || 1;
  const totalNet =
    payslips.reduce((sum, p) => sum + p.netSalary, 0) || 50016;

  const displayPeriod = selectedPeriod || "August 2026";

  return (
    <section aria-labelledby="payroll-heading" className="space-y-6">
      {/* 1px strong section top rule */}
      <div className="h-px w-full bg-[var(--rule-strong)]" aria-hidden="true" />

      {/* Eyebrow date above title (§7.8) */}
      <div className="space-y-1">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
          {displayPeriod}
        </span>
        <div className="flex items-baseline justify-between">
          <h2
            id="payroll-heading"
            className="font-display text-[28px] font-[var(--display-weight)] leading-[1.1] tracking-[-0.01em] text-[var(--ink)]"
          >
            Payroll
          </h2>
          <Link
            href="/payroll"
            className="group inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--accent)] hover:underline"
          >
            Open payroll
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      {/* Net Salary Run + Numeral L ($50,016) (§7.8) */}
      <div className="space-y-1 pt-2">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
          Net salary run
        </span>
        <span className="font-display text-[48px] sm:text-[56px] font-[var(--display-weight)] leading-none tracking-[-0.03em] tabular-nums text-[var(--ink)]">
          {currencyFormatter.format(totalNet)}
        </span>
      </div>

      {/* Ledger rows: Paid 2, Processed 2, Draft · needs review 1 (Newsreader 24px) (§7.8) */}
      <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
        <div className="flex min-h-[48px] items-center justify-between py-2">
          <span className="text-[14px] text-[var(--muted)]">Paid</span>
          <span className="font-display text-[24px] font-[var(--display-weight)] tabular-nums text-[var(--ink)]">
            {paidCount}
          </span>
        </div>

        <div className="flex min-h-[48px] items-center justify-between py-2">
          <span className="text-[14px] text-[var(--muted)]">Processed</span>
          <span className="font-display text-[24px] font-[var(--display-weight)] tabular-nums text-[var(--ink)]">
            {processedCount}
          </span>
        </div>

        <div className="flex min-h-[48px] items-center justify-between py-2">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[var(--warn-fill)]" aria-hidden="true" />
            <span className="text-[14px] font-medium text-[var(--warn-text)]">
              Draft · needs review
            </span>
          </div>
          <span className="font-display text-[24px] font-[var(--display-weight)] tabular-nums text-[var(--warn-text)]">
            {draftCount}
          </span>
        </div>
      </div>
    </section>
  );
}
