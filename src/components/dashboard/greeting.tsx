import * as React from "react";

export function Greeting({
  name = "Alex",
  role = "Admin / HR Specialist",
}: {
  name?: string;
  role?: string;
}) {
  const [formattedDate, setFormattedDate] = React.useState<string>("Thursday, Nov 26");

  React.useEffect(() => {
    try {
      const now = new Date();
      setFormattedDate(
        now.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        })
      );
    } catch {
      // fallback
    }
  }, []);

  return (
    <div className="space-y-2">
      {/* Eyebrow: Date · Role */}
      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
        <span className="text-[var(--muted)]">{formattedDate}</span>
        <span className="text-[var(--rule)]" aria-hidden="true">·</span>
        <span className="text-[var(--accent)]">{role}</span>
      </div>

      {/* Display XL Headline: Name is italic at weight 400 */}
      <h1 className="font-display text-[clamp(40px,5vw,68px)] font-[var(--display-weight)] leading-[1.05] tracking-[-0.03em] text-[var(--ink)]">
        Good afternoon, <span className="italic font-normal">{name}</span>.
      </h1>

      {/* Body L Subtitle */}
      <p className="max-w-[560px] text-[18px] font-normal leading-[1.5] text-[var(--muted)]">
        Shift is underway. Attendance is running on track and payroll ledger is waiting for review.
      </p>
    </div>
  );
}
