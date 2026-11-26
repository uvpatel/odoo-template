"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLeaveStore } from "@/stores/use-leave-store";

export function LeaveBalances() {
  const balances = useLeaveStore((state) => state.balances);

  const leaveTypes = [
    {
      id: "paid",
      label: "Paid leave",
      remaining: balances.paid?.remaining ?? 14,
      total: balances.paid?.total ?? 18,
    },
    {
      id: "sick",
      label: "Sick leave",
      remaining: balances.sick?.remaining ?? 8,
      total: balances.sick?.total ?? 10,
    },
    {
      id: "casual",
      label: "Casual leave",
      remaining: balances.casual?.remaining ?? 5,
      total: balances.casual?.total ?? 7,
    },
  ];

  return (
    <section aria-labelledby="leave-heading" className="space-y-6">
      {/* 1px strong section top rule */}
      <div className="h-px w-full bg-[var(--rule-strong)]" aria-hidden="true" />

      {/* Header with single primary text link action (§7.6) */}
      <div className="flex items-baseline justify-between">
        <h2
          id="leave-heading"
          className="font-display text-[28px] font-[var(--display-weight)] leading-[1.1] tracking-[-0.01em] text-[var(--ink)]"
        >
          Leave balances
        </h2>
        <Link
          href="/time-off/apply"
          className="group inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--accent)] hover:underline"
        >
          Request time off
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Three columns grid (§7.6: Eyebrow label, Numeral L days left, / N days caption, 4px accent bar) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-2">
        {leaveTypes.map((type) => {
          const ratio = type.total > 0 ? (type.remaining / type.total) * 100 : 0;

          return (
            <div key={type.id} className="space-y-2">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                {type.label}
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-[48px] sm:text-[56px] font-[var(--display-weight)] leading-none tracking-[-0.03em] tabular-nums text-[var(--ink)]">
                  {type.remaining}
                </span>
                <span className="text-[14px] text-[var(--muted)]">
                  / {type.total} days
                </span>
              </div>

              {/* 4px accent bar on --track */}
              <div
                className="h-1 w-full overflow-hidden rounded-full bg-[var(--track)]"
                role="progressbar"
                aria-label={`${type.label}: ${type.remaining} of ${type.total} days remaining`}
                aria-valuenow={type.remaining}
                aria-valuemin={0}
                aria-valuemax={type.total}
              >
                <div
                  className="h-full bg-[var(--accent)] transition-all duration-300"
                  style={{ width: `${ratio}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
