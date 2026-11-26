"use client";

import React from "react";
import { DashboardPageLayout } from "@/components/dashboard/dashboard-page-layout";
import { AttendanceStatus } from "@/components/attendance-status";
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
    <DashboardPageLayout
      eyebrow="Daily View"
      title="Today's Attendance Logs"
      description="Real-time check-in status and active shift tracking for today."
      actions={
        <Button
          size="sm"
          onClick={() => (isCheckedIn ? checkOut() : checkIn())}
          variant={isCheckedIn ? "outline" : "default"}
          className="gap-1.5 rounded-full"
        >
          {isCheckedIn ? <LogOut className="size-4 text-[var(--ok-text)]" /> : <LogIn className="size-4" />}
          {isCheckedIn ? "Clock Out" : "Clock In"}
        </Button>
      }
    >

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
                        <AttendanceStatus status={rec.status} />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
    </DashboardPageLayout>
  );
}