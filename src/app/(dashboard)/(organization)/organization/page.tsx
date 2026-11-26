"use client";

import React, { useEffect } from "react";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { SiteHeader } from "@/components/site-header";
import { useOrganizationStore } from "@/stores/use-organization-store";
import { useEmployeeStore } from "@/stores/use-employee-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, Users, MapPin, Briefcase, ChevronRight, Plus } from "lucide-react";
import Link from "next/link";

export default function OrganizationPage() {
  const departments = useOrganizationStore((state) => state.departments);
  const fetchDepartments = useOrganizationStore((state) => state.fetchDepartments);
  const employees = useEmployeeStore((state) => state.employees);

  useEffect(() => {
    fetchDepartments();
  }, [fetchDepartments]);

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="Organization Structure" />

      <DashboardContent className="flex flex-1 flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl flex items-center gap-2">
              <Building2 className="size-7 text-primary" />
              Company Organization & Teams
            </h1>
            <p className="text-sm text-muted-foreground">
              Overview of internal departments, team sizes, and organizational structure.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/organization/departments">
              <Button variant="outline" size="sm" className="gap-1.5">
                <Briefcase className="size-4" />
                Manage Units
              </Button>
            </Link>
          </div>
        </div>

        {/* Department Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {departments.map((dept) => {
            const count =
              employees.filter((e) => e.departmentName?.toLowerCase().includes(dept.name.toLowerCase()) || e.departmentId === dept.id).length ||
              dept.memberCount;

            return (
              <Card key={dept.id} className="p-5 flex flex-col justify-between hover:shadow-md transition-shadow">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Building2 className="size-5" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {count} Members
                    </Badge>
                  </div>

                  <div>
                    <CardTitle className="text-lg">{dept.name}</CardTitle>
                    <CardDescription className="text-xs mt-1">
                      {dept.description || "Core business division"}
                    </CardDescription>
                  </div>

                  <div className="text-xs text-muted-foreground pt-2 border-t flex items-center justify-between">
                    <span>Department Lead:</span>
                    <span className="font-semibold text-foreground">{dept.headName || "Alex Morgan"}</span>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </DashboardContent>
    </div>
  );
}