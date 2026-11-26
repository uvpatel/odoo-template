"use client";

import React from "react";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { SiteHeader } from "@/components/site-header";
import { useAttendanceStore } from "@/stores/use-attendance-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarRange, CheckCircle2, Clock } from "lucide-react";

export default function WeeklyAttendancePage() {
  const attendances = useAttendanceStore((state) => state.attendances);

  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="Weekly Attendance" />

      <DashboardContent className="flex flex-1 flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl flex items-center gap-2">
            <CalendarRange className="size-7 text-primary" />
            Weekly Attendance Summary
          </h1>
          <p className="text-sm text-muted-foreground">
            Aggregated shift hours and weekly timesheet view.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {daysOfWeek.map((day, idx) => (
            <Card key={day} className="p-4 text-center">
              <span className="text-xs font-semibold text-muted-foreground">{day}</span>
              <p className="text-xl font-bold mt-2">8.5 hrs</p>
              <Badge variant="outline" className="mt-2 text-[10px] border-emerald-500/30 text-emerald-600 bg-emerald-500/10">
                Completed
              </Badge>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Weekly Cumulative Statistics</CardTitle>
            <CardDescription className="text-xs">
              Expected: 40.0 hrs • Logged: 42.5 hrs • Overtime: +2.5 hrs
            </CardDescription>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            All attendance punches for this week are reconciled and approved.
          </CardContent>
        </Card>
      </DashboardContent>
    </div>
  );
}