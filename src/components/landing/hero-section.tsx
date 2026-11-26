import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AttendanceStatus } from "@/components/attendance-status";

export function HeroSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pt-16 pb-16 lg:px-8 lg:pt-24 lg:pb-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7 space-y-6">
          <p className="type-eyebrow text-[var(--accent)]">
            Human Resource Management System
          </p>
          <h1 className="font-display text-[clamp(42px,5.5vw,72px)] font-[var(--display-weight)] leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
            Every workday, perfectly aligned.
          </h1>
          <p className="max-w-[540px] text-[15px] sm:text-[17px] leading-relaxed text-[var(--muted)]">
            A calm, structured workspace for people operations. Track attendance, manage time off,
            align teams, and run payroll without spreadsheet clutter.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/sign-in"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--ink)] px-7 text-sm font-semibold text-[var(--on-ink)] transition-[transform,opacity] duration-150 ease-[var(--ease-out)] hover:opacity-90 active:scale-[0.97]"
            >
              Sign in to workspace
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/signup"
              className="inline-flex h-12 items-center rounded-full border border-[var(--rule)] px-7 text-sm font-semibold text-[var(--ink)] transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--surface-hover)] active:scale-[0.97]"
            >
              Create account
            </Link>
          </div>
        </div>

        {/* Subtle Hero Workday Timeline Preview */}
        <div className="lg:col-span-5">
          <div className="rounded-xl border border-[var(--rule)] bg-[var(--surface-hover)] p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[var(--rule)] pb-3">
              <span className="type-eyebrow text-[var(--muted)]">Today’s shift</span>
              <AttendanceStatus status="present" className="min-w-0 text-xs" />
            </div>

            <div className="flex items-baseline justify-between gap-4">
              <div>
                <span className="font-display text-4xl font-[var(--display-weight)] tabular-nums text-[var(--ink)]">
                  3h 51m
                </span>
                <p className="mt-1 text-xs text-[var(--muted)]">worked so far · illustrative shift</p>
              </div>
              <span className="rounded-full border border-[var(--rule)] bg-[var(--bg)] px-3 py-1 text-xs font-medium tabular-nums text-[var(--ink)]">
                In: 09:05 AM
              </span>
            </div>

            <div className="pt-2 space-y-2">
              <div className="relative h-1 w-full rounded-full bg-[var(--track)]">
                <div className="absolute left-0 top-0 h-1 w-[44%] rounded-full bg-[var(--accent)]" />
                <div className="absolute left-[44%] top-1/2 -translate-x-1/2 -translate-y-1/2 size-3 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)]" />
              </div>
              <div className="flex justify-between text-[11px] tabular-nums text-[var(--muted)]">
                <span>09:05 AM</span>
                <span className="text-[var(--warn-text)] font-medium">Lunch 1:00 PM</span>
                <span>6:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
