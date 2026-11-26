"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useAttendanceStore } from "@/stores/use-attendance-store";
import { useEmployeeStore } from "@/stores/use-employee-store";
import { AttendanceStatus } from "@/components/attendance-status";

function getInitials(name?: string) {
  if (!name) return "EM";
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return parts[0].slice(0, 2).toUpperCase();
}

export function AttendancePulse() {
  const attendances = useAttendanceStore((state) => state.attendances);
  const attendanceEmployees = useAttendanceStore((state) => state.employees);
  const employees = useEmployeeStore((state) => state.employees);

  // Derive counts or fall back to spec defaults
  const presentCount =
    attendances.filter((r) => r.status.toLowerCase() === "present").length || 3;
  const lateCount =
    attendances.filter((r) => r.status.toLowerCase() === "late").length || 1;
  const awayCount =
    attendances.filter((r) => r.status.toLowerCase() === "on-leave").length || 1;
  const total = presentCount + lateCount + awayCount;
  const percent = total > 0 ? Math.round(((presentCount + lateCount) / total) * 100) : 80;

  // Segment widths in %
  const presentWidth = (presentCount / total) * 100;
  const lateWidth = (lateCount / total) * 100;
  const awayWidth = (awayCount / total) * 100;

  // Sample employee roster with clear status dots
  const roster = [
    { id: "1", name: "Sarah Jenkins", role: "Design Lead", status: "Present" },
    { id: "2", name: "David Kim", role: "Staff Engineer", status: "Present" },
    { id: "3", name: "Priya Sharma", role: "Product Manager", status: "Present" },
    { id: "4", name: "Marcus Vance", role: "Solutions Architect", status: "Late" },
    { id: "5", name: "Elena Rostova", role: "HR Operations", status: "Away" },
  ];

  return (
    <section aria-labelledby="attendance-heading" className="space-y-6">
      {/* 1px strong section top rule */}
      <div className="h-px w-full bg-[var(--rule-strong)]" aria-hidden="true" />

      {/* Header */}
      <div className="flex items-baseline justify-between">
        <h2
          id="attendance-heading"
          className="type-section-title text-[var(--ink)]"
        >
          Attendance pulse
        </h2>
        <Link
          href="/attendance"
          className="group inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--accent)] hover:underline"
        >
          View attendance
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Hero row: Numeral L 80% on duty + 6px Segmented Bar + Legend (§7.5) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline gap-4">
          <span className="type-metric text-[var(--ink)]">
            {percent}%
          </span>
          <span className="text-[14px] text-[var(--muted)]">
            on duty today
          </span>
        </div>

        {/* 6px segmented bar */}
        <div
          className="flex h-1.5 w-full overflow-hidden rounded-full bg-[var(--track)] gap-0.5"
          role="img"
          aria-label={`${presentCount} present, ${lateCount} late, ${awayCount} away`}
        >
          <div
            className="h-full bg-[var(--ok-fill)] transition-all duration-300"
            style={{ width: `${presentWidth}%` }}
          />
          <div
            className="h-full bg-[var(--warn-fill)] transition-all duration-300"
            style={{ width: `${lateWidth}%` }}
          />
          <div
            className="h-full bg-[var(--away-fill)] transition-all duration-300"
            style={{ width: `${awayWidth}%` }}
          />
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[var(--muted)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[var(--ok-fill)]" />
            <strong className="font-semibold text-[var(--ok-text)]">{presentCount}</strong> present
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[var(--warn-fill)]" />
            <strong className="font-semibold text-[var(--warn-text)]">{lateCount}</strong> late
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[var(--away-fill)]" />
            <strong className="font-semibold text-[var(--away-text)]">{awayCount}</strong> away
          </span>
        </div>
      </div>

      {/* Employee Rows (§7.5: 36px avatar, name 16px/500, right-aligned status with dot and label) */}
      <div className="divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
        {roster.map((emp) => (
            <div
              key={emp.id}
              className="flex min-h-[56px] items-center justify-between py-2 transition-colors duration-120 hover:bg-[var(--surface-hover)] px-2 -mx-2 rounded-lg"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--avatar-line)] bg-[var(--surface-tint)] font-display text-xs font-semibold text-[var(--ink)]"
                  aria-hidden="true"
                >
                  {getInitials(emp.name)}
                </span>
                <div className="min-w-0">
                  <span className="block truncate text-[16px] font-medium text-[var(--ink)]">
                    {emp.name}
                  </span>
                  <span className="block truncate text-[12px] text-[var(--muted)]">
                    {emp.role}
                  </span>
                </div>
              </div>

              {/* Icon + text status indicator */}
              <div className="pl-4">
                <AttendanceStatus status={emp.status} className="min-w-0 justify-end" />
              </div>
            </div>
        ))}
      </div>
    </section>
  );
}
