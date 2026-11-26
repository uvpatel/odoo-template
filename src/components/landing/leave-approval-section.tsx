"use client";

import * as React from "react";
import { IconCheck, IconClock, IconSend } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

const stages = [
  {
    id: "submitted",
    label: "1. Submitted",
    icon: IconSend,
    statusText: "Pending review",
    statusTone: "text-[var(--warn-text)]",
    summary: "Employee submits a Paid, Sick, Casual, or Unpaid leave request with dates and reason.",
    actionHint: "Balances checked automatically against remaining quota.",
  },
  {
    id: "review",
    label: "2. Manager review",
    icon: IconClock,
    statusText: "In approval queue",
    statusTone: "text-[var(--accent)]",
    summary: "Managers and HR see the request in the Leave Approvals queue alongside team availability.",
    actionHint: "One-click Approve or Reject with immediate status update.",
  },
  {
    id: "approved",
    label: "3. Approved",
    icon: IconCheck,
    statusText: "Approved",
    statusTone: "text-[var(--ok-text)]",
    summary: "Once approved, leave balances update and the employee’s attendance status reflects On leave.",
    actionHint: "Full request history preserved for HR records.",
  },
];

export function LeaveApprovalSection() {
  const [activeStage, setActiveStage] = React.useState(0);
  const current = stages[activeStage];

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-24">
      <div className="border-t border-[var(--rule-strong)] pt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        {/* Interactive Approval Preview */}
        <div className="lg:col-span-7 order-2 lg:order-1">
          <div className="rounded-xl border border-[var(--rule)] bg-[var(--bg)] p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-4">
              <div>
                <span className="type-eyebrow text-[var(--muted)]">Leave request · #101</span>
                <p className="mt-1 text-base font-medium text-[var(--ink)]">
                  Paid leave · 3 days (Sep 1 – Sep 3)
                </p>
              </div>
              <span className={cn("text-xs font-semibold", current.statusTone)}>
                {current.statusText}
              </span>
            </div>

            {/* Stage Selector */}
            <div
              role="tablist"
              aria-label="Leave approval workflow stages"
              className="grid grid-cols-1 gap-2 sm:grid-cols-3"
            >
              {stages.map((stage, idx) => {
                const Icon = stage.icon;
                const isSelected = idx === activeStage;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStage(idx)}
                    className={cn(
                      "flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors duration-150 ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                      isSelected
                        ? "border-[var(--accent)] bg-[var(--surface-tint)] text-[var(--ink)]"
                        : "border-[var(--rule)] text-[var(--muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]"
                    )}
                  >
                    <Icon className="size-4 shrink-0" stroke={1.75} aria-hidden="true" />
                    <span>{stage.label}</span>
                  </button>
                );
              })}
            </div>

            <div role="tabpanel" className="rounded-lg bg-[var(--surface-hover)] p-4 space-y-1.5">
              <p className="text-sm leading-relaxed text-[var(--ink)]">{current.summary}</p>
              <p className="text-xs text-[var(--muted)]">{current.actionHint}</p>
            </div>
          </div>
        </div>

        {/* Editorial Copy */}
        <div className="lg:col-span-5 order-1 lg:order-2 space-y-5">
          <span className="type-eyebrow text-[var(--accent)]">Time off &amp; approvals</span>
          <h2 className="type-page-title text-[var(--ink)]">
            Less waiting. Clearer decisions.
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--muted)]">
            Leave requests move cleanly from submission to manager review without email threads.
            Employees see their remaining Paid, Sick, and Casual balances upfront, while managers
            review and act from a single approval queue.
          </p>
        </div>
      </div>
    </section>
  );
}
