"use client";

import React from "react";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { SiteHeader } from "@/components/site-header";
import { useAttendanceStore } from "@/stores/use-attendance-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CalendarDays, Clock, LogIn, LogOut, CheckCircle2 } from "lucide-react";

export default function DailyAttendancePage() {
  const attendances = useAttendanceStore((state) => state.attendances);
  const employees = useAttendanceStore((state) => state.employees);
  const isCheckedIn = useAttendanceStore((state) => state.isCheckedIn);
  const checkIn = useAttendanceStore((state) => state.checkIn);
  const checkOut = useAttendanceStore((state) => state.checkOut);

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="Daily Attendance" />

      <DashboardContent className="flex flex-1 flex-col gap-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl flex items-center gap-2">
              <CalendarDays className="size-7 text-primary" />
              Today&apos;s Attendance Logs
            </h1>
            <p className="text-sm text-muted-foreground">
              Real-time check-in status and active shift tracking for today.
            </p>
          </div>

          <Button
            size="sm"
            onClick={() => (isCheckedIn ? checkOut() : checkIn())}
            variant={isCheckedIn ? "outline" : "default"}
            className="gap-1.5"
          >
            {isCheckedIn ? <LogOut className="size-4 text-emerald-500" /> : <LogIn className="size-4" />}
            {isCheckedIn ? "Clock Out" : "Clock In"}
          </Button>
        </div>

        <Card>
          <CardHeader className="border-b">
            <CardTitle className="text-base">Today&apos;s Logs</CardTitle>
            <CardDescription className="text-xs">
              Live status for current date {new Date().toLocaleDateString()}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Punch In</TableHead>
                  <TableHead>Punch Out</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendances.map((rec) => {
                  const emp = employees[rec.userId];
                  return (
                    <TableRow key={rec.id}>
                      <TableCell className="font-medium text-xs">
                        {emp ? `${emp.firstName} ${emp.lastName}` : `User #${rec.userId}`}
                      </TableCell>
                      <TableCell className="text-xs font-mono">{rec.checkInTime || "—"}</TableCell>
                      <TableCell className="text-xs font-mono">{rec.checkOutTime || "—"}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-600 text-xs">
                          {rec.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </DashboardContent>
    </div>
  );
}