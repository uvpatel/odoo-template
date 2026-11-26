import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCtaSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-20 lg:px-8 lg:pb-24">
      <div className="rounded-xl bg-[#1E1A16] px-8 py-14 text-[#FAF7F2] sm:px-12 sm:py-16 lg:flex lg:items-center lg:justify-between lg:gap-12">
        <div className="max-w-xl space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FB7185]">
            Get started
          </p>
          <h2 className="font-display text-[clamp(32px,4vw,48px)] font-normal leading-[1.08] tracking-[-0.025em] text-[#FAF7F2]">
            A better workday starts here.
          </h2>
          <p className="text-[15px] leading-relaxed text-[#A89F92]">
            Sign in to your existing Dayflow workspace or create an account to begin managing
            attendance, time off, people, and payroll.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 lg:mt-0 lg:shrink-0">
          <Link
            href="/sign-in"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#FAF7F2] px-7 text-sm font-semibold text-[#1E1A16] transition-[transform,opacity] duration-150 ease-[var(--ease-out)] hover:opacity-90 active:scale-[0.97]"
          >
            Sign in
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/signup"
            className="inline-flex h-12 items-center rounded-full border border-[#3A332B] px-7 text-sm font-semibold text-[#FAF7F2] transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-[#26211B] active:scale-[0.97]"
          >
            Create account
          </Link>
        </div>
      </div>
    </section>
  );
}
