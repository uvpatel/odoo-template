import * as React from "react";

export function Greeting({
  name,
  role,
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
      {/* Eyebrow: Date · Role (only if role is provided) */}
      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
        <span className="text-[var(--muted)]">{formattedDate}</span>
        {role ? (
          <>
            <span className="text-[var(--rule)]" aria-hidden="true">·</span>
            <span className="text-[var(--accent)]">{role}</span>
          </>
        ) : null}
      </div>

      {/* Display Headline: 32–36px mobile, 44–48px desktop, upright Newsreader */}
      <h1 className="type-greeting text-[var(--ink)]">
        {name ? `Good afternoon, ${name}.` : "Good afternoon."}
      </h1>

      {/* Body Subtitle */}
      <p className="max-w-[560px] text-[14px] sm:text-[15px] font-normal leading-[1.55] text-[var(--muted)]">
        Shift is underway. Attendance is running on track and payroll ledger is waiting for review.
      </p>
    </div>
  );
}
