"use client";

import React from "react";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { SiteHeader } from "@/components/site-header";
import { useLeaveStore } from "@/stores/use-leave-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plane, Clock, Calendar, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function LeaveBalancePage() {
  const balances = useLeaveStore((state) => state.balances);

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="Leave Balances" />

      <DashboardContent className="flex flex-1 flex-col gap-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl flex items-center gap-2">
              <Calendar className="size-7 text-primary" />
              Annual Leave Allowances & Balance
            </h1>
            <p className="text-sm text-muted-foreground">
              Overview of allocated days, taken leaves, and remaining quota for 2026.
            </p>
          </div>

          <Link href="/time-off/apply">
            <Button size="sm" className="gap-1.5">
              Apply For Leave
              <ArrowRight className="size-3.5" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Plane className="size-5 text-primary" />
                  <CardTitle className="text-xl">Paid Annual Leave</CardTitle>
                </div>
                <CardDescription className="text-xs">
                  Full pay vacation days accrued annually
                </CardDescription>
              </div>
              <Badge variant="default" className="text-xs">
                {balances.paid.remaining} Days Left
              </Badge>
            </div>
            <div className="mt-4 pt-4 border-t flex items-center justify-between text-xs text-muted-foreground">
              <span>Total Quota: {balances.paid.total} days</span>
              <span>Used: {balances.paid.used} days</span>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Clock className="size-5 text-emerald-500" />
                  <CardTitle className="text-xl">Sick / Medical Leave</CardTitle>
                </div>
                <CardDescription className="text-xs">
                  Health issues and doctor consultations
                </CardDescription>
              </div>
              <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-600 text-xs">
                {balances.sick.remaining} Days Left
              </Badge>
            </div>
            <div className="mt-4 pt-4 border-t flex items-center justify-between text-xs text-muted-foreground">
              <span>Total Quota: {balances.sick.total} days</span>
              <span>Used: {balances.sick.used} days</span>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Calendar className="size-5 text-amber-500" />
                  <CardTitle className="text-xl">Casual / Personal</CardTitle>
                </div>
                <CardDescription className="text-xs">
                  Unforeseen urgent personal obligations
                </CardDescription>
              </div>
              <Badge variant="outline" className="border-amber-500/30 bg-amber-500/10 text-amber-600 text-xs">
                {balances.casual.remaining} Days Left
              </Badge>
            </div>
            <div className="mt-4 pt-4 border-t flex items-center justify-between text-xs text-muted-foreground">
              <span>Total Quota: {balances.casual.total} days</span>
              <span>Used: {balances.casual.used} days</span>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Sparkles className="size-5 text-muted-foreground" />
                  <CardTitle className="text-xl">Unpaid Leave</CardTitle>
                </div>
                <CardDescription className="text-xs">
                  Extended leaves outside standard benefits
                </CardDescription>
              </div>
              <Badge variant="secondary" className="text-xs">
                {balances.unpaid.remaining} Days Available
              </Badge>
            </div>
            <div className="mt-4 pt-4 border-t flex items-center justify-between text-xs text-muted-foreground">
              <span>Total Allowance: {balances.unpaid.total} days</span>
              <span>Used: {balances.unpaid.used} days</span>
            </div>
          </Card>
        </div>
      </DashboardContent>
    </div>
  );
}