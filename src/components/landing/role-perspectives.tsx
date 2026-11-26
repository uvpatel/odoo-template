"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const roles = [
  {
    id: "employee",
    label: "Employee",
    headline: "Clear visibility into your own workday.",
    summary:
      "Clock in and out, monitor elapsed shift hours, review weekly timesheets, check remaining leave balances, and submit time-off or regularization requests.",
    items: [
      { title: "Shift clock & daily logs", detail: "Track punch-in time, lunch window, and worked hours." },
      { title: "Leave balances & requests", detail: "View Paid, Sick, and Casual days and apply in seconds." },
      { title: "Personal profile & payslips", detail: "Keep contact details current and view pay breakdowns." },
    ],
  },
  {
    id: "manager",
    label: "Manager",
    headline: "See who is on duty and act on requests fast.",
    summary:
      "Monitor team attendance pulse, spot late arrivals or absences early, and approve or reject leave requests from one focused queue.",
    items: [
      { title: "Team attendance pulse", detail: "Know who is present, late, or on leave at a glance." },
      { title: "Leave approval queue", detail: "Review dates, reasons, and act with immediate feedback." },
      { title: "Attendance regularization", detail: "Review and resolve manual punch-time corrections." },
    ],
  },
  {
    id: "hr-admin",
    label: "HR Admin",
    headline: "Structured people operations across the company.",
    summary:
      "Manage the employee directory, onboarding, departments, holiday calendars, salary structures, payslip disbursement, and organization-wide policies.",
    items: [
      { title: "Directory & onboarding", detail: "Add employees, assign departments, and track readiness." },
      { title: "Payroll & salary tiers", detail: "Maintain structures and move payslips from Draft to Paid." },
      { title: "Organization settings", detail: "Configure shift hours, grace periods, and leave quotas." },
    ],
  },
];

export function RolePerspectives() {
  const [selectedId, setSelectedId] = React.useState("employee");
  const current = roles.find((r) => r.id === selectedId) ?? roles[0];

  return (
    <section
      id="roles"
      className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-24"
    >
      <div className="border-t border-[var(--rule-strong)] pt-10 space-y-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <span className="type-eyebrow text-[var(--accent)]">Role-based perspectives</span>
            <h2 className="type-page-title text-[var(--ink)]">
              One team. Three perspectives.
            </h2>
          </div>

          {/* Segmented Control */}
          <div
            role="tablist"
            aria-label="Select user role perspective"
            className="inline-flex rounded-full border border-[var(--rule)] bg-[var(--surface-hover)] p-1"
          >
            {roles.map((role) => {
              const isSelected = role.id === selectedId;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(role.id)}
                  className={cn(
                    "min-h-[38px] cursor-pointer rounded-full px-4 text-xs sm:text-sm font-medium transition-colors duration-150 ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                    isSelected
                      ? "bg-[var(--ink)] text-[var(--on-ink)]"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
                  )}
                >
                  {role.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Role Panel */}
        <div
          role="tabpanel"
          className="grid grid-cols-1 gap-8 rounded-xl border border-[var(--rule)] bg-[var(--bg)] p-6 sm:p-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-5 space-y-3">
            <span className="type-eyebrow text-[var(--accent)]">{current.label} view</span>
            <h3 className="type-section-title text-[var(--ink)]">{current.headline}</h3>
            <p className="text-[14px] leading-relaxed text-[var(--muted)]">{current.summary}</p>
          </div>

          <div className="lg:col-span-7 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
            {current.items.map((item) => (
              <div key={item.title} className="py-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span className="text-sm font-semibold text-[var(--ink)]">{item.title}</span>
                <span className="text-sm text-[var(--muted)] sm:text-right">{item.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
