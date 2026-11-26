"use client";

import * as React from "react";
import { Greeting } from "@/components/dashboard/greeting";
import { ShiftOverview } from "@/components/dashboard/shift-overview";
import { AttendancePulse } from "@/components/dashboard/attendance-pulse";
import { LeaveBalances } from "@/components/dashboard/leave-balances";
import { ActionQueue } from "@/components/dashboard/action-queue";
import { PayrollSummary } from "@/components/dashboard/payroll-summary";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { useSession } from "@/lib/auth-client";

export default function DashboardPage() {
  const { data: session } = useSession();
  const sessionUser = session?.user;

  const firstName = sessionUser?.name
    ? sessionUser.name.trim().split(/\s+/)[0]
    : sessionUser?.email
      ? sessionUser.email.split("@")[0]
      : undefined;
  const userRole = (sessionUser as { role?: string } | undefined)?.role;

  return (
    <main className="w-full">
      <DashboardContent className="space-y-16">
        {/* 7.3 Greeting */}
        <Greeting name={firstName} role={userRole} />

        {/* Main / Rail layout: Flex row, gap 16, Main (2fr), Rail (1fr) */}
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Main Column (2fr) */}
          <div className="w-full lg:flex-[2_1_560px] min-w-0 space-y-16">
            {/* 7.4 Today's shift */}
            <ShiftOverview />

            {/* 7.5 Attendance pulse */}
            <AttendancePulse />

            {/* 7.6 Leave balances */}
            <LeaveBalances />
          </div>

          {/* Rail Column (1fr) */}
          <div className="w-full lg:flex-[1_1_300px] min-w-0 space-y-16">
            {/* 7.7 Needs attention (Action Queue) */}
            <ActionQueue />

            {/* 7.8 Payroll */}
            <PayrollSummary />
          </div>
        </div>

        {/* 7.9 Recent activity (Full Width) */}
        <RecentActivity />
      </DashboardContent>
    </main>
  );
}
