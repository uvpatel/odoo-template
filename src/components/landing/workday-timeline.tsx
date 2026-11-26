"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const steps = [
  {
    id: "clock-in",
    time: "09:05 AM",
    title: "Clock in",
    progress: 12,
    description:
      "Employees punch in from the web dashboard or daily attendance view, recording shift start immediately.",
    meta: "Attendance log · Status set to Present",
  },
  {
    id: "tracking",
    time: "10:30 AM",
    title: "Attendance tracking",
    progress: 34,
    description:
      "Managers and HR see who is present, late, or on leave across the organization in real time.",
    meta: "Attendance pulse · Department visibility",
  },
  {
    id: "progress",
    time: "12:15 PM",
    title: "Workday progress",
    progress: 52,
    description:
      "Elapsed hours and remaining shift time update automatically against the configured office schedule.",
    meta: "Today’s shift · Tabular duration tracking",
  },
  {
    id: "break",
    time: "01:00 PM",
    title: "Break or lunch",
    progress: 68,
    description:
      "Scheduled lunch windows and grace periods appear directly on the shift timeline without guesswork.",
    meta: "Policy schedule · Configurable in Settings",
  },
  {
    id: "clock-out",
    time: "06:00 PM",
    title: "Clock out",
    progress: 100,
    description:
      "Closing the shift finalizes daily hours for weekly timesheets, regularization, and payroll review.",
    meta: "Weekly timesheet · Ready for review",
  },
];

export function WorkdayTimeline() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const current = steps[activeIndex];

  return (
    <section
      id="workday"
      className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-24"
    >
      <div className="border-t border-[var(--rule-strong)] pt-10 space-y-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <span className="type-eyebrow text-[var(--accent)]">Daily cadence</span>
            <h2 className="type-page-title text-[var(--ink)]">
              One workday. Every workflow.
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-[var(--muted)]">
            Select any stage of the shift to see how Dayflow connects attendance, schedules, and timesheets.
          </p>
        </div>

        {/* Interactive Progress Line */}
        <div className="space-y-6">
          <div className="relative hidden md:block pt-2">
            <div className="h-[2px] w-full bg-[var(--track)]" />
            <div
              className="absolute left-0 top-2 h-[2px] bg-[var(--accent)] transition-[width] duration-300 ease-[var(--ease-out)]"
              style={{ width: `${current.progress}%` }}
            />
          </div>

          {/* Step Selectors */}
          <div
            role="tablist"
            aria-label="Workday timeline stages"
            className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-5"
          >
            {steps.map((step, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "group flex min-h-[44px] cursor-pointer flex-col items-start rounded-lg border px-4 py-3 text-left transition-colors duration-150 ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                    isSelected
                      ? "border-[var(--accent)] bg-[var(--surface-tint)]"
                      : "border-[var(--rule)] bg-transparent hover:bg-[var(--surface-hover)]"
                  )}
                >
                  <span
                    className={cn(
                      "text-[11px] font-semibold tabular-nums tracking-[0.08em]",
                      isSelected ? "text-[var(--accent)]" : "text-[var(--muted)]"
                    )}
                  >
                    {step.time}
                  </span>
                  <span className="mt-1 text-[14px] font-medium text-[var(--ink)]">
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail */}
          <div
            role="tabpanel"
            className="grid grid-cols-1 gap-6 border-y border-[var(--rule)] py-7 md:grid-cols-12 md:items-center"
          >
            <div className="md:col-span-4 space-y-1">
              <span className="type-eyebrow text-[var(--accent)]">{current.time}</span>
              <h3 className="type-section-title text-[var(--ink)]">{current.title}</h3>
            </div>
            <div className="md:col-span-8 space-y-2">
              <p className="text-[15px] leading-relaxed text-[var(--ink)]">
                {current.description}
              </p>
              <p className="text-[12px] font-medium text-[var(--muted)]">{current.meta}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
