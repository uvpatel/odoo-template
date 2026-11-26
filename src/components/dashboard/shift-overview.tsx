"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import { useAttendanceStore } from "@/stores/use-attendance-store";

export function ShiftOverview() {
  const isCheckedIn = useAttendanceStore((state) => state.isCheckedIn);
  const userCheckIn = useAttendanceStore((state) => state.userCheckIn);
  const actionLoading = useAttendanceStore((state) => state.actionLoading);
  const checkIn = useAttendanceStore((state) => state.checkIn);
  const checkOut = useAttendanceStore((state) => state.checkOut);

  // Client time calculations
  const [elapsed, setElapsed] = React.useState({ hours: 3, mins: 51 });
  const [remaining, setRemaining] = React.useState({ hours: 5, mins: 4 });
  const [nowLabel, setNowLabel] = React.useState("Now 12:56 PM");

  React.useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      const currentHours = now.getHours();
      const currentMinutes = now.getMinutes();

      setNowLabel(
        `Now ${now.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        })}`
      );

      if (isCheckedIn) {
        // Assume standard shift 09:00 to 18:00
        const startMinutes = 9 * 60 + 5; // 9:05 AM
        const nowTotalMins = Math.max(currentHours * 60 + currentMinutes, startMinutes);
        const workedMins = Math.min(nowTotalMins - startMinutes, 9 * 60);
        const remainMins = Math.max(9 * 60 - workedMins, 0);

        setElapsed({
          hours: Math.floor(workedMins / 60),
          mins: workedMins % 60,
        });
        setRemaining({
          hours: Math.floor(remainMins / 60),
          mins: remainMins % 60,
        });
      }
    };

    updateTimes();
    const interval = setInterval(updateTimes, 30000);
    return () => clearInterval(interval);
  }, [isCheckedIn]);

  const handleToggleClock = async () => {
    if (isCheckedIn) {
      await checkOut();
    } else {
      await checkIn();
    }
  };

  const shiftStatusText = isCheckedIn
    ? `On the clock · in at ${userCheckIn?.checkInTime || "09:05 AM"}`
    : "Shift ended · recorded for today";

  // Timeline percentages: 9:00 AM (0%) to 6:00 PM (100%) = 9 hours (540 mins)
  const workedMinsTotal = elapsed.hours * 60 + elapsed.mins;
  const workedPercent = isCheckedIn
    ? Math.min(100, Math.max(2, Number(((workedMinsTotal / 540) * 100).toFixed(1))))
    : 100;
  const lunchPercent = 44.4;

  return (
    <section aria-labelledby="shift-heading" className="space-y-6">
      {/* 1px strong section top rule (§7.4) */}
      <div className="h-px w-full bg-[var(--rule-strong)]" aria-hidden="true" />

      {/* Header: Title left, Status right */}
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="shift-heading"
          className="font-display text-[28px] font-[var(--display-weight)] leading-[1.1] tracking-[-0.01em] text-[var(--ink)]"
        >
          Today’s shift
        </h2>
        <span className="text-[13px] font-semibold text-[var(--muted)]">
          {shiftStatusText}
        </span>
      </div>

      {/* Hero row: Numeral XL left, Primary Pill Button right */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 pt-2">
        <div>
          <span className="font-display text-[clamp(56px,8vw,96px)] font-[var(--display-weight)] leading-[0.95] tracking-[-0.04em] tabular-nums text-[var(--ink)]">
            {elapsed.hours}h {String(elapsed.mins).padStart(2, "0")}m
          </span>
          <p className="mt-2 text-[13px] text-[var(--muted)]">
            worked so far today
          </p>
        </div>

        {/* Primary Action Button (Single Primary Button on View) */}
        <button
          type="button"
          onClick={handleToggleClock}
          disabled={actionLoading}
          aria-busy={actionLoading}
          className="inline-flex h-[52px] cursor-pointer items-center justify-center rounded-full bg-[var(--ink)] px-8 text-[14px] font-semibold text-[var(--on-ink)] transition-[transform,opacity] duration-150 ease-[var(--ease-out)] hover:opacity-90 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 disabled:opacity-50"
        >
          {actionLoading ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="size-4 animate-spin" />
              Updating…
            </span>
          ) : isCheckedIn ? (
            "Clock out"
          ) : (
            "Clock in"
          )}
        </button>
      </div>

      {/* Timeline (§7.4) */}
      <div
        className="pt-6 pb-2"
        role="region"
        aria-label="Shift timeline: Clock in 9:05 AM, Now 12:56 PM, Lunch 1:00 PM, Shift end 6:00 PM"
      >
        <div className="relative w-full">
          {/* Now label floating above the pin */}
          <div
            className="absolute -top-7 -translate-x-1/2 text-[11px] font-semibold text-[var(--accent)] whitespace-nowrap"
            style={{ left: `${workedPercent}%` }}
          >
            {nowLabel}
          </div>

          {/* Background track (2px) */}
          <div className="h-0.5 w-full bg-[var(--track)] relative">
            {/* 4px accent progress line */}
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-[var(--accent)] transition-all duration-300"
              style={{ width: `${workedPercent}%` }}
            />

            {/* Filled dot at Clock In */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 size-2 rounded-full bg-[var(--ink)] -translate-x-1/2" />

            {/* 20px ringed dot at Now */}
            <div
              className="absolute top-1/2 -translate-y-1/2 size-5 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)] -translate-x-1/2 flex items-center justify-center shadow-xs"
              style={{ left: `${workedPercent}%` }}
            >
              <div className="size-2 rounded-full bg-[var(--accent)]" />
            </div>

            {/* 2px warn-fill tick for Lunch */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-0.5 h-3 bg-[var(--warn-fill)] -translate-x-1/2"
              style={{ left: `${lunchPercent}%` }}
            />

            {/* Hollow dot at Shift end */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 size-2 rounded-full border border-[var(--ink)] bg-[var(--bg)] translate-x-1/2" />
          </div>

          {/* Timeline labels below in Caption style */}
          <div className="flex justify-between pt-3 text-[13px] text-[var(--muted)]">
            <span>Clock in (09:05 AM)</span>
            <span className="text-[var(--warn-text)] font-medium">Lunch (1:00 PM)</span>
            <span>Shift end (6:00 PM)</span>
          </div>
        </div>
      </div>

      {/* Stat row: three columns divided by hairlines (§7.4) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--rule)] border-y border-[var(--rule)] py-4">
        <div className="py-2 sm:py-0 sm:pr-4">
          <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            Remaining today
          </span>
          <span className="mt-1 block font-display text-[32px] font-[var(--display-weight)] leading-[1.2] tracking-[-0.01em] tabular-nums text-[var(--ink)]">
            {remaining.hours}h {String(remaining.mins).padStart(2, "0")}m
          </span>
        </div>

        <div className="py-2 sm:py-0 sm:px-4">
          <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            Next break
          </span>
          <span className="mt-1 block font-display text-[32px] font-[var(--display-weight)] leading-[1.2] tracking-[-0.01em] text-[var(--warn-text)]">
            Lunch in 4 min
          </span>
        </div>

        <div className="py-2 sm:py-0 sm:pl-4">
          <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            Lunch window
          </span>
          <span className="mt-1 block font-display text-[32px] font-[var(--display-weight)] leading-[1.2] tracking-[-0.01em] text-[var(--ink)]">
            1:00 PM
          </span>
        </div>
      </div>
    </section>
  );
}
