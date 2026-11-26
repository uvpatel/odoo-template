"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ActivityItem = {
  id: string;
  date: string;
  title: string;
  detail: string;
  href: string;
  statusDot?: "approved" | "warn";
};

export function RecentActivity() {
  const activities: ActivityItem[] = [
    {
      id: "1",
      date: "Today",
      title: "Your shift is in progress",
      detail: "Checked in at 09:05 AM via web portal",
      href: "/attendance/daily",
    },
    {
      id: "2",
      date: "Aug 25",
      title: "August payslip processed",
      detail: "Alex Morgan · $4,168 net pay scheduled for deposit",
      href: "/payroll",
    },
    {
      id: "3",
      date: "Aug 24",
      title: "Leave request needs review",
      detail: "David Kim · Sick leave (2 days) · Aug 26–27",
      href: "/approvals/leave",
      statusDot: "warn",
    },
    {
      id: "4",
      date: "Aug 22",
      title: "Leave request approved",
      detail: "Sarah Jenkins · Casual leave (1 day) · Aug 23",
      href: "/time-off",
      statusDot: "approved",
    },
  ];

  return (
    <section aria-labelledby="activity-heading" className="space-y-6">
      {/* 1px strong section top rule (§7.9) */}
      <div className="h-px w-full bg-[var(--rule-strong)]" aria-hidden="true" />

      {/* Header */}
      <div className="flex items-baseline justify-between">
        <h2
          id="activity-heading"
          className="font-display text-[28px] font-[var(--display-weight)] leading-[1.1] tracking-[-0.01em] text-[var(--ink)]"
        >
          Recent activity
        </h2>
        <Link
          href="/attendance"
          className="group inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--accent)] hover:underline"
        >
          View all records
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Full-width activity rows: date 96px, title (Row title Newsreader 22px), detail (§7.9) */}
      <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
        {activities.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="group flex flex-col sm:flex-row sm:items-baseline min-h-[56px] py-4 px-2 -mx-2 rounded-lg transition-colors duration-120 hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {/* Date column (96px wide, 13px / 600 / --muted) */}
            <span className="w-24 shrink-0 text-[13px] font-semibold text-[var(--muted)] pb-1 sm:pb-0">
              {item.date}
            </span>

            {/* Title (Newsreader 22px / --display-weight / leading 1.3) + detail (14px / --muted) */}
            <div className="flex-1 min-w-0 pr-4">
              <div className="flex items-center gap-2">
                {item.statusDot && (
                  <span
                    className="size-2 rounded-full shrink-0"
                    style={{
                      backgroundColor:
                        item.statusDot === "approved"
                          ? "var(--ok-fill)"
                          : "var(--warn-fill)",
                    }}
                    aria-hidden="true"
                  />
                )}
                <span className="font-display text-[22px] font-[var(--display-weight)] leading-[1.3] tracking-[-0.01em] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                  {item.title}
                </span>
              </div>
              <p className="mt-1 text-[14px] text-[var(--muted)]">
                {item.detail}
              </p>
            </div>

            {/* Trailing arrow on hover */}
            <ArrowRight className="size-4 shrink-0 text-[var(--accent)] self-center hidden sm:block opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5" />
          </Link>
        ))}
      </div>
    </section>
  );
}
