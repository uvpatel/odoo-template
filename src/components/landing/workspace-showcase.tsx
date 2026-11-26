import { AttendanceStatus } from "@/components/attendance-status";

const annotations = [
  {
    num: "1",
    title: "Shift overview",
    detail: "Live elapsed hours, clock-in/out button, and remaining workday time.",
  },
  {
    num: "2",
    title: "Attendance pulse",
    detail: "At-a-glance present, late, and away breakdown using icon + text indicators.",
  },
  {
    num: "3",
    title: "Needs attention",
    detail: "Prioritized queue linking directly to pending leave approvals and payroll.",
  },
  {
    num: "4",
    title: "Payroll summary",
    detail: "Current cycle net run with paid, processed, and draft counts.",
  },
];

export function WorkspaceShowcase() {
  return (
    <section
      id="workspace"
      className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-24"
    >
      <div className="border-t border-[var(--rule-strong)] pt-10 space-y-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <span className="type-eyebrow text-[var(--accent)]">Product preview</span>
            <h2 className="type-page-title text-[var(--ink)]">
              Inside the Dayflow workspace
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-[var(--muted)]">
            Every section on the dashboard is separated by clean hairlines so key figures and pending actions stand out immediately.
          </p>
        </div>

        {/* Realistic HTML Frame matching the actual Dashboard UI */}
        <div className="rounded-xl border border-[var(--rule)] bg-[var(--bg)] overflow-hidden">
          {/* Mock Top Chrome */}
          <div className="flex h-12 items-center justify-between border-b border-[var(--rule)] px-5 bg-[var(--surface-hover)]">
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-lg font-semibold text-[var(--ink)]">
                Dayflow
              </span>
              <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                Dashboard
              </span>
            </div>
            <span className="rounded-full border border-[var(--ok-fill)]/25 bg-[var(--bg)] px-2.5 py-0.5 text-[11px] font-medium tabular-nums text-[var(--ok-text)]">
              In: 09:05 AM
            </span>
          </div>

          {/* Dashboard 2fr / 1fr Layout */}
          <div className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-12 lg:p-8">
            {/* Left Main Column */}
            <div className="lg:col-span-8 space-y-8">
              <div className="border-t border-[var(--rule-strong)] pt-4 flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <span className="type-eyebrow text-[var(--muted)]">1 · Today’s shift</span>
                  <p className="mt-1 font-display text-4xl sm:text-5xl font-[var(--display-weight)] tabular-nums text-[var(--ink)]">
                    3h 51m
                  </p>
                </div>
                <span className="inline-flex h-9 items-center rounded-full bg-[var(--ink)] px-5 text-xs font-semibold text-[var(--on-ink)]">
                  Clock out
                </span>
              </div>

              <div className="border-t border-[var(--rule)] pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="type-eyebrow text-[var(--muted)]">2 · Attendance pulse</span>
                  <span className="text-xs tabular-nums text-[var(--muted)]">80% on duty</span>
                </div>
                <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
                  <div className="flex items-center justify-between py-2.5 text-sm">
                    <span className="font-medium text-[var(--ink)]">Sarah Jenkins</span>
                    <AttendanceStatus status="present" className="min-w-0 justify-end" />
                  </div>
                  <div className="flex items-center justify-between py-2.5 text-sm">
                    <span className="font-medium text-[var(--ink)]">David Kim</span>
                    <AttendanceStatus status="late" className="min-w-0 justify-end" />
                  </div>
                  <div className="flex items-center justify-between py-2.5 text-sm">
                    <span className="font-medium text-[var(--ink)]">Priya Sharma</span>
                    <AttendanceStatus status="on-leave" className="min-w-0 justify-end" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Rail */}
            <div className="lg:col-span-4 space-y-6 lg:border-l lg:border-[var(--rule)] lg:pl-8">
              <div className="border-t border-[var(--rule-strong)] pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="type-eyebrow text-[var(--muted)]">3 · Needs attention</span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--warn-text)]">
                    3 open
                  </span>
                </div>
                <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)] text-sm">
                  <div className="py-2.5 flex items-baseline gap-3">
                    <span className="font-display text-lg text-[var(--warn-text)]">1</span>
                    <span className="font-medium text-[var(--ink)]">Approve leave</span>
                  </div>
                  <div className="py-2.5 flex items-baseline gap-3">
                    <span className="font-display text-lg text-[var(--warn-text)]">2</span>
                    <span className="font-medium text-[var(--ink)]">Review directory</span>
                  </div>
                  <div className="py-2.5 flex items-baseline gap-3">
                    <span className="font-display text-lg text-[var(--warn-text)]">3</span>
                    <span className="font-medium text-[var(--ink)]">Review payroll</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-[var(--rule)] pt-4 space-y-2">
                <span className="type-eyebrow text-[var(--muted)]">4 · Payroll</span>
                <p className="font-display text-3xl font-[var(--display-weight)] tabular-nums text-[var(--ink)]">
                  $50,016
                </p>
                <p className="text-xs text-[var(--muted)]">
                  Paid · Processed · Draft tracking
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Annotations Strip */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {annotations.map((item) => (
            <div key={item.num} className="space-y-1.5 border-t border-[var(--rule)] pt-4">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-lg text-[var(--accent)]">{item.num}</span>
                <h3 className="text-sm font-semibold text-[var(--ink)]">{item.title}</h3>
              </div>
              <p className="text-[13px] leading-relaxed text-[var(--muted)]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
