const payslipRows = [
  {
    id: "PS-2026-08-02",
    employee: "Sarah Connor",
    basic: "$6,000",
    allowances: "+$4,000",
    deductions: "-$920",
    net: "$9,080",
    status: "Paid",
    tone: "text-[var(--ok-text)]",
  },
  {
    id: "PS-2026-08-01",
    employee: "Alex Morgan",
    basic: "$8,500",
    allowances: "+$5,500",
    deductions: "-$1,220",
    net: "$12,780",
    status: "Processed",
    tone: "text-[var(--warn-text)]",
  },
  {
    id: "PS-2026-08-04",
    employee: "Emma Watson",
    basic: "$4,200",
    allowances: "+$2,800",
    deductions: "-$704",
    net: "$6,296",
    status: "Draft",
    tone: "text-[var(--muted)]",
  },
];

export function PayrollSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-24">
      <div className="border-t border-[var(--rule-strong)] pt-10 space-y-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 space-y-2">
            <span className="type-eyebrow text-[var(--accent)]">Payroll &amp; salary structures</span>
            <h2 className="type-page-title text-[var(--ink)]">
              Payroll without spreadsheet clutter.
            </h2>
          </div>
          <p className="lg:col-span-5 text-[14px] leading-relaxed text-[var(--muted)]">
            Configure salary structures (Basic, HRA, Special Allowance, Provident Fund, Professional Tax)
            and track every payslip from Draft to Paid.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Summary Totals */}
          <div className="lg:col-span-4 rounded-xl border border-[var(--rule)] bg-[var(--surface-hover)] p-6 flex flex-col justify-between space-y-6">
            <div>
              <span className="type-eyebrow text-[var(--muted)]">Illustrative cycle total</span>
              <p className="mt-2 type-metric text-[var(--ink)]">$50,016</p>
              <p className="mt-2 text-xs text-[var(--muted)]">
                Net salary run across structured compensation tiers
              </p>
            </div>

            <div className="divide-y divide-[var(--rule)] border-t border-[var(--rule)] text-xs">
              <div className="py-2.5 flex justify-between">
                <span className="text-[var(--muted)]">Earnings</span>
                <span className="font-medium text-[var(--ink)]">Basic + HRA + Allowances</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-[var(--muted)]">Deductions</span>
                <span className="font-medium text-[var(--ink)]">Provident Fund + Tax</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-[var(--muted)]">Statuses</span>
                <span className="font-medium text-[var(--ink)]">Draft · Processed · Paid</span>
              </div>
            </div>
          </div>

          {/* Ledger Table */}
          <div className="lg:col-span-8 rounded-xl border border-[var(--rule)] bg-[var(--bg)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--rule)] bg-[var(--surface-hover)]">
                    <th className="px-4 py-3 type-eyebrow text-[var(--muted)]">Employee</th>
                    <th className="px-4 py-3 type-eyebrow text-[var(--muted)]">Basic</th>
                    <th className="px-4 py-3 type-eyebrow text-[var(--muted)]">Allowances</th>
                    <th className="px-4 py-3 type-eyebrow text-[var(--muted)]">Deductions</th>
                    <th className="px-4 py-3 type-eyebrow text-[var(--muted)]">Net pay</th>
                    <th className="px-4 py-3 type-eyebrow text-[var(--muted)] text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--rule)]">
                  {payslipRows.map((row) => (
                    <tr
                      key={row.id}
                      className="hover:bg-[var(--surface-hover)] transition-colors duration-120"
                    >
                      <td className="px-4 py-3.5">
                        <p className="text-sm font-medium text-[var(--ink)]">{row.employee}</p>
                        <p className="font-mono text-[11px] text-[var(--muted)]">{row.id}</p>
                      </td>
                      <td className="px-4 py-3.5 text-sm tabular-nums text-[var(--ink)]">{row.basic}</td>
                      <td className="px-4 py-3.5 text-sm tabular-nums text-[var(--ok-text)]">{row.allowances}</td>
                      <td className="px-4 py-3.5 text-sm tabular-nums text-[var(--accent)]">{row.deductions}</td>
                      <td className="px-4 py-3.5 text-sm font-semibold tabular-nums text-[var(--ink)]">{row.net}</td>
                      <td className="px-4 py-3.5 text-right text-xs font-medium">
                        <span className={row.tone}>{row.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
