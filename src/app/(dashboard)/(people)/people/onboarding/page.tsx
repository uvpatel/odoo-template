"use client";

import React from "react";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { SiteHeader } from "@/components/site-header";
import { useEmployeeStore } from "@/stores/use-employee-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UserPlus, Users, CheckCircle2, Clock, Calendar } from "lucide-react";
import Link from "next/link";

export default function OnboardingPage() {
  const employees = useEmployeeStore((state) => state.employees);
  const setAddOpen = useEmployeeStore((state) => state.setAddOpen);

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="Employee Onboarding" />

      <DashboardContent className="flex flex-1 flex-col gap-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="type-page-title text-[var(--ink)] flex items-center gap-2.5">
              <UserPlus className="size-7 text-primary" />
              New Joiner Onboarding Workflow
            </h1>
            <p className="text-sm text-muted-foreground">
              Track document verification, IT asset setup, and welcome checklist items.
            </p>
          </div>

          <Link href="/people">
            <Button size="sm" className="gap-1.5" onClick={() => setAddOpen(true)}>
              <UserPlus className="size-4" />
              Start New Onboarding
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>In Progress</span>
                <Clock className="size-4 text-amber-500" />
              </CardDescription>
              <CardTitle className="font-display text-4xl font-[var(--display-weight)] tabular-nums">2</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Pending document submission
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>Completed This Month</span>
                <CheckCircle2 className="size-4 text-emerald-500" />
              </CardDescription>
              <CardTitle className="font-display text-4xl font-[var(--display-weight)] tabular-nums">5</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Fully activated accounts
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>Upcoming Starts</span>
                <Calendar className="size-4 text-primary" />
              </CardDescription>
              <CardTitle className="font-display text-4xl font-[var(--display-weight)] tabular-nums">1</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Starting next Monday
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="border-b">
            <CardTitle className="text-base">Recent Joiners Pipeline</CardTitle>
            <CardDescription className="text-xs">
              Active candidates undergoing verification & workspace provisioning
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0 divide-y divide-border/50">
            {employees.slice(0, 4).map((emp, i) => (
              <div key={emp.id} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-xs">
                    {emp.firstName[0]}{emp.lastName[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-xs">{emp.firstName} {emp.lastName}</p>
                    <p className="text-[11px] text-muted-foreground">{emp.roleName || "Software Engineer"} • {emp.departmentName || "Engineering"}</p>
                  </div>
                </div>
                <Badge variant={i === 0 ? "outline" : "secondary"} className="text-xs">
                  {i === 0 ? "Setup Pending" : "100% Provisioned"}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </DashboardContent>
    </div>
  );
}