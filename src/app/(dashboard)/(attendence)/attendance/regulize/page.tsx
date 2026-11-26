"use client";

import React, { useState } from "react";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { SiteHeader } from "@/components/site-header";
import { useAttendanceStore } from "@/stores/use-attendance-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ClockAlert, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function RegularizeAttendancePage() {
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [correctedIn, setCorrectedIn] = useState("09:00");
  const [correctedOut, setCorrectedOut] = useState("18:00");
  const [reason, setReason] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      toast.success("Attendance regularization request submitted for manager review!");
      setReason("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="Attendance Regularization" />

      <DashboardContent className="flex flex-1 flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl flex items-center gap-2">
            <ClockAlert className="size-7 text-primary" />
            Attendance Correction & Regularization
          </h1>
          <p className="text-sm text-muted-foreground">
            Submit a missed biometric punch or time adjustment for approval.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Correction Request</CardTitle>
            <CardDescription className="text-xs">
              Provide actual in/out times and reason for missed punch.
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="date">Shift Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="in">Requested Check-In</Label>
                  <Input
                    id="in"
                    type="time"
                    value={correctedIn}
                    onChange={(e) => setCorrectedIn(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="out">Requested Check-Out</Label>
                  <Input
                    id="out"
                    type="time"
                    value={correctedOut}
                    onChange={(e) => setCorrectedOut(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reason">Reason for Correction</Label>
                <Textarea
                  id="reason"
                  placeholder="e.g. Biometric scanner offline, forgot to punch out due to client meeting..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  required
                />
              </div>
            </CardContent>

            <CardFooter className="flex justify-end border-t pt-4">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit Correction Request"}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </DashboardContent>
    </div>
  );
}