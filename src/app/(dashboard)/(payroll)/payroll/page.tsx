"use client";

import React, { useEffect } from "react";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { SiteHeader } from "@/components/site-header";
import { usePayrollStore, Payslip } from "@/stores/use-payroll-store";
import { useEmployeeStore } from "@/stores/use-employee-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CreditCard, DollarSign, CheckCircle2, Clock, Plus, FileText, Download } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function PayrollPage() {
  const payslips = usePayrollStore((state) => state.payslips);
  const selectedPeriod = usePayrollStore((state) => state.selectedPeriod);
  const markAsPaid = usePayrollStore((state) => state.markAsPaid);
  const generatePayslip = usePayrollStore((state) => state.generatePayslip);
  const employees = useEmployeeStore((state) => state.employees);

  const totalDisbursed = payslips.reduce((acc, p) => acc + p.netSalary, 0);
  const paidCount = payslips.filter((p) => p.status === "paid").length;

  const handleDownload = (id: string) => {
    toast.success(`Exporting payslip PDF #${id}`);
  };

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="Payroll & Payslips" />

      <DashboardContent className="flex flex-1 flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-2 border-b border-[var(--rule)] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Payroll Ledger
            </span>
            <h1 className="font-display text-3xl font-[var(--display-weight)] tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">
              Payroll Disbursement &amp; Payslips
            </h1>
            <p className="text-sm text-[var(--muted)]">
              Manage salary processing, tax deductions, and employee pay stubs for {selectedPeriod}.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/payroll/structured">
              <Button variant="outline" size="sm" className="gap-1.5 rounded-full">
                <FileText className="size-4" />
                Salary Structures
              </Button>
            </Link>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em]">
                <span>Total Net Payroll</span>
                <DollarSign className="size-4 text-[var(--ok-text)]" />
              </CardDescription>
              <CardTitle className="font-display text-4xl font-[var(--display-weight)] tabular-nums text-[var(--ok-text)]">
                ${totalDisbursed.toLocaleString()}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Cycle: {selectedPeriod}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em]">
                <span>Payslips Generated</span>
                <FileText className="size-4 text-[var(--accent)]" />
              </CardDescription>
              <CardTitle className="font-display text-4xl font-[var(--display-weight)] tabular-nums">
                {payslips.length}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              {paidCount} paid, {payslips.length - paidCount} pending
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em]">
                <span>Disbursement Status</span>
                <CheckCircle2 className="size-4 text-[var(--warn-text)]" />
              </CardDescription>
              <CardTitle className="font-display text-4xl font-[var(--display-weight)] tabular-nums">
                {Math.round((paidCount / (payslips.length || 1)) * 100)}%
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Completion for current month
            </CardContent>
          </Card>
        </div>

        {/* Table of Payslips */}
        <Card>
          <CardHeader className="px-6 py-4 border-b">
            <CardTitle className="text-base">Payslip Registry</CardTitle>
            <CardDescription className="text-xs">
              Detailed salary breakdown and payment status for all employees
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[120px]">Slip ID</TableHead>
                  <TableHead>Employee</TableHead>
                  <TableHead>Basic Pay</TableHead>
                  <TableHead>Allowances</TableHead>
                  <TableHead>Deductions</TableHead>
                  <TableHead>Net Salary</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payslips.map((slip) => (
                  <TableRow key={slip.id}>
                    <TableCell className="font-mono text-xs font-semibold">
                      {slip.id}
                    </TableCell>
                    <TableCell>
                      <div className="font-medium text-xs">{slip.employeeName}</div>
                      <div className="text-[11px] text-muted-foreground">{slip.month} {slip.year}</div>
                    </TableCell>
                    <TableCell className="text-xs font-mono">${slip.basicSalary.toLocaleString()}</TableCell>
                    <TableCell className="text-xs font-mono text-[var(--ok-text)]">+${slip.allowances.toLocaleString()}</TableCell>
                    <TableCell className="text-xs font-mono text-destructive">-${slip.deductions.toLocaleString()}</TableCell>
                    <TableCell className="text-xs font-mono font-bold text-foreground">
                      ${slip.netSalary.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      {slip.status === "paid" ? (
                        <Badge variant="outline" className="border-[var(--ok-fill)]/30 bg-[var(--ok-fill)]/10 text-[var(--ok-text)] text-xs">
                          Paid
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="border-[var(--warn-fill)]/30 bg-[var(--warn-fill)]/10 text-[var(--warn-text)] text-xs">
                          Processed
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="size-7 p-0"
                          onClick={() => handleDownload(slip.id)}
                        >
                          <Download className="size-3.5" />
                        </Button>
                        {slip.status !== "paid" && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs"
                            onClick={() => markAsPaid(slip.id)}
                          >
                            Mark Paid
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </DashboardContent>
    </div>
  );
}