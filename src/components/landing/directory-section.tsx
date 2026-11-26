const directorySample = [
  {
    name: "Sarah Connor",
    role: "HR Director",
    department: "Human Resources",
    state: "Active",
  },
  {
    name: "David Kim",
    role: "Staff Engineer",
    department: "Engineering",
    state: "Active",
  },
  {
    name: "Priya Sharma",
    role: "Product Manager",
    department: "Product",
    state: "On leave",
  },
  {
    name: "John Doe",
    role: "Senior Accountant",
    department: "Finance",
    state: "Active",
  },
];

export function DirectorySection() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-24">
      <div className="border-t border-[var(--rule-strong)] pt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5 space-y-5">
          <span className="type-eyebrow text-[var(--accent)]">People &amp; Organization</span>
          <h2 className="type-page-title text-[var(--ink)]">
            Everyone has a place.
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--muted)]">
            Keep employee profiles, onboarding progress, departments, and role assignments
            in one structured directory. Search by name, email, or department without
            digging through disconnected sheets.
          </p>

          <dl className="divide-y divide-[var(--rule)] border-y border-[var(--rule)] text-sm">
            <div className="py-3 flex justify-between gap-4">
              <dt className="font-medium text-[var(--ink)]">Employee directory</dt>
              <dd className="text-[var(--muted)] text-right">Profiles, contact info &amp; status</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="font-medium text-[var(--ink)]">Onboarding</dt>
              <dd className="text-[var(--muted)] text-right">Structured new-hire readiness</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="font-medium text-[var(--ink)]">Departments &amp; roles</dt>
              <dd className="text-[var(--muted)] text-right">Teams, leads &amp; holiday calendars</dd>
            </div>
          </dl>
        </div>

        {/* Realistic Directory Preview */}
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-[var(--rule)] bg-[var(--bg)] overflow-hidden">
            <div className="flex items-center justify-between border-b border-[var(--rule)] bg-[var(--surface-hover)] px-5 py-3.5">
              <span className="type-eyebrow text-[var(--muted)]">Employee directory</span>
              <span className="text-xs text-[var(--muted)]">Illustrative roster</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--rule)]">
                    <th className="px-5 py-3 type-eyebrow text-[var(--muted)]">Employee</th>
                    <th className="px-5 py-3 type-eyebrow text-[var(--muted)]">Department</th>
                    <th className="px-5 py-3 type-eyebrow text-[var(--muted)] text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--rule)]">
                  {directorySample.map((person) => (
                    <tr
                      key={person.name}
                      className="hover:bg-[var(--surface-hover)] transition-colors duration-120"
                    >
                      <td className="px-5 py-3.5">
                        <p className="text-sm font-medium text-[var(--ink)]">{person.name}</p>
                        <p className="text-xs text-[var(--muted)]">{person.role}</p>
                      </td>
                      <td className="px-5 py-3.5 text-sm text-[var(--muted)]">
                        {person.department}
                      </td>
                      <td className="px-5 py-3.5 text-right text-xs font-medium">
                        <span
                          className={
                            person.state === "Active"
                              ? "text-[var(--ok-text)]"
                              : "text-[var(--away-text)]"
                          }
                        >
                          {person.state}
                        </span>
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
