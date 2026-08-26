import DashboardPage from "@/components/dashboard/dashboardpage"
import { SiteHeader } from "@/components/site-header"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <DashboardPage />
      </div>
    </>
  )
}