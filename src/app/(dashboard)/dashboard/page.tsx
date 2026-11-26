import DashboardPage from "@/components/dashboard/dashboardpage";
import { SiteHeader } from "@/components/site-header";

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--ink)]">
      <SiteHeader />
      <div className="flex-1 w-full">
        <DashboardPage />
      </div>
    </div>
  );
}
