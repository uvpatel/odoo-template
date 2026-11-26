"use client";

import React from "react";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { SiteHeader } from "@/components/site-header";
import { usePayrollStore } from "@/stores/use-payroll-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FileSpreadsheet, DollarSign, Layers } from "lucide-react";

export default function StructuredPayrollPage() {
  const structures = usePayrollStore((state) => state.structures);

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="Salary Structures" />

      <DashboardContent className="flex flex-1 flex-col gap-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl flex items-center gap-2">
            <Layers className="size-7 text-primary" />
            Salary Component Structures
          </h1>
          <p className="text-sm text-muted-foreground">
            Configured compensation bands, basic pay splits, HRA, and tax deduction schemes.
          </p>
        </div>

        {/* Structure Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {structures.map((st) => (
            <Card key={st.id} className="p-5 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{st.name}</CardTitle>
                  <Badge variant="outline" className="font-mono text-xs">
                    Grade {st.id}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-2">
                  <div className="flex justify-between border-b pb-1">
                    <span className="text-muted-foreground">Basic Pay:</span>
                    <span className="font-mono font-medium">${st.basicSalary}</span>
                  </div>
                  <div className="flex justify-between border-b pb-1">
                    <span className="text-muted-foreground">HRA:</span>
                    <span className="font-mono font-medium">${st.hra}</span>
                  </div>
                  <div className="flex justify-between border-b pb-1">
                    <span className="text-muted-foreground">Special Allowance:</span>
                    <span className="font-mono font-medium">${st.specialAllowance}</span>
                  </div>
                  <div className="flex justify-between border-b pb-1">
                    <span className="text-muted-foreground">Provident Fund:</span>
                    <span className="font-mono font-medium text-rose-600">-${st.providentFund}</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between font-bold text-sm bg-muted/40 p-2.5 rounded-md">
                  <span>Net Estimated Monthly Pay:</span>
                  <span className="text-primary font-mono text-base">${st.netPay}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </DashboardContent>
    </div>
  );
}