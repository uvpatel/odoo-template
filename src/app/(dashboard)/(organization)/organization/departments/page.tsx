"use client";

import { DataTable } from "@/components/main/data-table";
import React from "react";
import data from "@/components/dashboard/data.json";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { SiteHeader } from "@/components/main/site-header";
import { Building2 } from "lucide-react";

export default function DepartmentsPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader title="Departments" />
      <DashboardContent className="flex flex-1 flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl flex items-center gap-2">
            <Building2 className="size-7 text-primary" />
            Departments Directory
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage organization units, hierarchy, and member allocations.
          </p>
        </div>
        <DataTable data={data} />
      </DashboardContent>
    </div>
  );
}