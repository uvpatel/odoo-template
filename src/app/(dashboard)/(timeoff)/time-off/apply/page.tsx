"use client";

import React from "react";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { SiteHeader } from "@/components/site-header";
import { useLeaveStore } from "@/stores/use-leave-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarPlus, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ApplyTimeOffPage() {
  const router = useRouter();
  const leaveTypes = useLeaveStore((state) => state.leaveTypes);
  const applyForm = useLeaveStore((state) => state.applyForm);
  const setApplyForm = useLeaveStore((state) => state.setApplyForm);
  const applyLeave = useLeaveStore((state) => state.applyLeave);
  const actionLoading = useLeaveStore((state) => state.actionLoading);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await applyLeave(1);
    if (success) {
      router.push("/time-off");
    }
  };

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="Apply For Leave" />

      <DashboardContent className="flex flex-1 flex-col gap-6">
        <div className="flex items-center gap-2">
          <Link href="/time-off">
            <Button variant="ghost" size="sm" className="gap-1.5 text-xs text-muted-foreground">
              <ArrowLeft className="size-3.5" />
              Back to Time Off
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <CalendarPlus className="size-5 text-primary" />
              New Time Off Request
            </CardTitle>
            <CardDescription className="text-xs">
              Fill out your leave dates and reason for manager approval.
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="leaveType">Leave Category</Label>
                <Select
                  value={applyForm.leaveType}
                  onValueChange={(val) => {
                    if (val) setApplyForm({ leaveType: val });
                  }}
                >
                  <SelectTrigger id="leaveType">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {leaveTypes.map((type) => (
                      <SelectItem key={type.id} value={type.name}>
                        {type.name.toUpperCase()} ({type.description || "Standard"})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={applyForm.startDate}
                    onChange={(e) => setApplyForm({ startDate: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={applyForm.endDate}
                    onChange={(e) => setApplyForm({ endDate: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reason">Reason / Description</Label>
                <Input
                  id="reason"
                  placeholder="e.g. Vacation, personal matters, health check"
                  value={applyForm.reason}
                  onChange={(e) => setApplyForm({ reason: e.target.value })}
                />
              </div>
            </CardContent>

            <CardFooter className="flex justify-end gap-2 border-t pt-4">
              <Link href="/time-off">
                <Button variant="outline" type="button">Cancel</Button>
              </Link>
              <Button type="submit" disabled={actionLoading}>
                {actionLoading ? "Submitting..." : "Submit Application"}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </DashboardContent>
    </div>
  );
}