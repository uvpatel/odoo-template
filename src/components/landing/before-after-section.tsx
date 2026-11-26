import { IconCheck, IconMinus } from "@tabler/icons-react";

const beforeItems = [
  {
    title: "Spreadsheet-based processes",
    detail: "Attendance logs, leave balances, and salary calculations split across separate files.",
  },
  {
    title: "Manual follow-ups",
    detail: "Chasing managers in chat or email to confirm leave approvals or missed punches.",
  },
  {
    title: "Scattered employee requests",
    detail: "No single place for employees to check shift progress, balances, or payslip status.",
  },
];

const withItems = [
  {
    title: "Organized employee records",
    detail: "Directory, onboarding, departments, and roles maintained in one shared system.",
  },
  {
    title: "Clear approval workflows",
    detail: "Leave and regularization requests move cleanly through pending, approved, or rejected states.",
  },
  {
    title: "Connected people operations",
    detail: "Attendance, time off, and payroll stay aligned under one calm workspace.",
  },
];

export function BeforeAfterSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-24">
      <div className="border-t border-[var(--rule-strong)] pt-10 space-y-10">
        <div className="space-y-2 max-w-2xl">
          <span className="type-eyebrow text-[var(--accent)]">Why teams switch</span>
          <h2 className="type-page-title text-[var(--ink)]">
            The quiet work behind a great workday.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Before Dayflow */}
          <div className="rounded-xl border border-[var(--rule)] bg-[var(--bg)] p-6 sm:p-8 space-y-6">
            <div className="border-b border-[var(--rule)] pb-4">
              <span className="type-eyebrow text-[var(--muted)]">Before Dayflow</span>
              <h3 className="mt-1 type-section-title text-[var(--muted)]">
                Fragmented daily operations
              </h3>
            </div>
            <ul className="divide-y divide-[var(--rule)]">
              {beforeItems.map((item) => (
                <li key={item.title} className="py-4 first:pt-0 last:pb-0 flex items-start gap-3">
                  <IconMinus
                    className="size-4 mt-1 shrink-0 text-[var(--muted)]"
                    stroke={1.75}
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-[var(--ink)]">{item.title}</p>
                    <p className="text-[13px] leading-relaxed text-[var(--muted)]">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* With Dayflow */}
          <div className="rounded-xl border border-[var(--rule-strong)] bg-[var(--surface-hover)] p-6 sm:p-8 space-y-6">
            <div className="border-b border-[var(--rule)] pb-4">
              <span className="type-eyebrow text-[var(--accent)]">With Dayflow</span>
              <h3 className="mt-1 type-section-title text-[var(--ink)]">
                Aligned people operations
              </h3>
            </div>
            <ul className="divide-y divide-[var(--rule)]">
              {withItems.map((item) => (
                <li key={item.title} className="py-4 first:pt-0 last:pb-0 flex items-start gap-3">
                  <IconCheck
                    className="size-4 mt-1 shrink-0 text-[var(--ok-text)]"
                    stroke={2}
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[var(--ink)]">{item.title}</p>
                    <p className="text-[13px] leading-relaxed text-[var(--muted)]">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
