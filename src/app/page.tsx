import { LandingHeader } from "@/components/landing/landing-header";
import { HeroSection } from "@/components/landing/hero-section";
import { OperationalSnapshot } from "@/components/landing/operational-snapshot";
import { WorkdayTimeline } from "@/components/landing/workday-timeline";
import { WorkspaceShowcase } from "@/components/landing/workspace-showcase";
import { DirectorySection } from "@/components/landing/directory-section";
import { LeaveApprovalSection } from "@/components/landing/leave-approval-section";
import { PayrollSection } from "@/components/landing/payroll-section";
import { RolePerspectives } from "@/components/landing/role-perspectives";
import { BeforeAfterSection } from "@/components/landing/before-after-section";
import { FaqSection } from "@/components/landing/faq-section";
import { FinalCtaSection } from "@/components/landing/final-cta-section";
import { LandingFooter } from "@/components/landing/landing-footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col scroll-smooth">
      <LandingHeader />

      <main className="flex-1">
        <HeroSection />
        <OperationalSnapshot />
        <WorkdayTimeline />
        <WorkspaceShowcase />
        <DirectorySection />
        <LeaveApprovalSection />
        <PayrollSection />
        <RolePerspectives />
        <BeforeAfterSection />
        <FaqSection />
        <FinalCtaSection />
      </main>

      <LandingFooter />
    </div>
  );
}
