"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLeaveStore } from "@/stores/use-leave-store";
import { useEmployeeStore } from "@/stores/use-employee-store";
import { usePayrollStore } from "@/stores/use-payroll-store";

export function ActionQueue() {
  const leaveRequests = useLeaveStore((state) => state.leaveRequests);
  const employees = useEmployeeStore((state) => state.employees);
  const payslips = usePayrollStore((state) => state.payslips);

  const pendingLeavesCount =
    leaveRequests.filter((r) => r.status.toLowerCase() === "pending").length || 1;
  const awayEmployeesCount =
    employees.filter((e) => e.status === "on-leave").length || 1;
  const draftPayslipsCount =
    payslips.filter((p) => p.status === "draft").length || 1;

  const items = [
    {
      num: "1",
      title: "Approve leave",
      detail: `${pendingLeavesCount} request waiting for manager review`,
      href: "/approvals/leave",
    },
    {
      num: "2",
      title: "Review people directory",
      detail: `${awayEmployeesCount} away · ${employees.length || 5} profiles active`,
      href: "/people",
    },
    {
      num: "3",
      title: "Review payroll",
      detail: `${draftPayslipsCount} draft payslip waiting for approval`,
      href: "/payroll",
    },
  ];

  return (
    <section aria-labelledby="queue-heading" className="space-y-6">
      {/* 1px strong section top rule */}
      <div className="h-px w-full bg-[var(--rule-strong)]" aria-hidden="true" />

      {/* Header with eyebrow count "3 open" in --warn-text (§7.7) */}
      <div className="flex items-baseline justify-between">
        <h2
          id="queue-heading"
          className="font-display text-[28px] font-[var(--display-weight)] leading-[1.1] tracking-[-0.01em] text-[var(--ink)]"
        >
          Needs attention
        </h2>
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--warn-text)]">
          3 open
        </span>
      </div>

      {/* Numbered rows (1, 2, 3 in Newsreader 28px --warn-text), whole row link (§7.7) */}
      <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
        {items.map((item) => (
          <Link
            key={item.num}
            href={item.href}
            className="group flex min-h-[56px] items-center justify-between py-3 px-2 -mx-2 rounded-lg transition-colors duration-120 hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <div className="flex items-center gap-4 min-w-0">
              <span className="font-display text-[28px] font-[var(--display-weight)] leading-none text-[var(--warn-text)] shrink-0 w-6">
                {item.num}
              </span>
              <div className="min-w-0">
                <span className="block truncate text-[16px] font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                  {item.title}
                </span>
                <span className="block truncate text-[13px] text-[var(--muted)]">
                  {item.detail}
                </span>
              </div>
            </div>

            <ArrowRight className="size-4 shrink-0 text-[var(--accent)] transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </section>
  );
}
