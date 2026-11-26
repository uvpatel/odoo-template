"use client";

import React, { useEffect, useMemo } from "react";
import {
  CheckCircle2,
  XCircle,
  Clock,
  Search,
  Filter,
  RefreshCw,
  Calendar,
  AlertCircle,
  FileCheck2,
  ChevronLeft,
  ChevronRight,
  User,
} from "lucide-react";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { SiteHeader } from "@/components/site-header";
import { useLeaveStore } from "@/stores/use-leave-store";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function LeaveApprovalsPage() {
  const leaveRequests = useLeaveStore((state) => state.leaveRequests);
  const employees = useLeaveStore((state) => state.employees);
  const loading = useLeaveStore((state) => state.loading);
  const actionLoadingId = useLeaveStore((state) => state.actionLoadingId);
  const searchQuery = useLeaveStore((state) => state.searchQuery);
  const statusFilter = useLeaveStore((state) => state.statusFilter);
  const page = useLeaveStore((state) => state.page);
  const limit = useLeaveStore((state) => state.limit);

  const setSearchQuery = useLeaveStore((state) => state.setSearchQuery);
  const setStatusFilter = useLeaveStore((state) => state.setStatusFilter);
  const setPage = useLeaveStore((state) => state.setPage);
  const fetchLeaveData = useLeaveStore((state) => state.fetchLeaveData);
  const approveLeave = useLeaveStore((state) => state.approveLeave);
  const rejectLeave = useLeaveStore((state) => state.rejectLeave);

  useEffect(() => {
    fetchLeaveData();
  }, [fetchLeaveData]);

  // Filtered & Paginated records
  const filteredRequests = useMemo(() => {
    return leaveRequests.filter((req) => {
      const emp = employees[req.employeeId];
      const fullName = emp ? `${emp.firstName} ${emp.lastName}`.toLowerCase() : "";
      const matchesSearch =
        fullName.includes(searchQuery.toLowerCase()) ||
        req.leaveType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (req.reason && req.reason.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus =
        statusFilter === "all" ||
        req.status.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [leaveRequests, employees, searchQuery, statusFilter]);

  const totalPages = Math.ceil(filteredRequests.length / limit) || 1;
  const paginatedRequests = useMemo(() => {
    const start = (page - 1) * limit;
    return filteredRequests.slice(start, start + limit);
  }, [filteredRequests, page, limit]);

  // Counts
  const pendingCount = leaveRequests.filter((r) => r.status.toLowerCase() === "pending").length;
  const approvedCount = leaveRequests.filter((r) => r.status.toLowerCase() === "approved").length;
  const rejectedCount = leaveRequests.filter((r) => r.status.toLowerCase() === "rejected").length;

  const calculateDays = (start: string, end: string) => {
    try {
      const s = new Date(start);
      const e = new Date(end);
      const diffTime = Math.abs(e.getTime() - s.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      return isNaN(diffDays) ? 1 : diffDays;
    } catch {
      return 1;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "approved":
        return (
          <Badge variant="outline" className="border-[var(--ok-fill)]/30 bg-[var(--ok-fill)]/10 text-[var(--ok-text)] gap-1 font-medium">
            <CheckCircle2 className="size-3" /> Approved
          </Badge>
        );
      case "rejected":
        return (
          <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive gap-1 font-medium">
            <XCircle className="size-3" /> Rejected
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="border-[var(--warn-fill)]/30 bg-[var(--warn-fill)]/10 text-[var(--warn-text)] gap-1 font-medium">
            <Clock className="size-3" /> Pending Review
          </Badge>
        );
    }
  };

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="Leave Approvals" />

      <DashboardContent className="flex flex-1 flex-col gap-6">
        {/* Page Header */}
        <div className="flex flex-col gap-2 border-b border-[var(--rule)] pb-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-1">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Time Off Governance
            </span>
            <h1 className="font-display text-3xl font-[var(--display-weight)] tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">
              Leave Approvals &amp; Authorizations
            </h1>
            <p className="text-sm text-[var(--muted)]">
              Review, approve, or reject team leave requests and time-off balances.
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={fetchLeaveData}
            disabled={loading}
            className="gap-1.5 w-fit rounded-full"
          >
            <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em]">
                <span>Pending Review</span>
                <Clock className="size-4 text-[var(--warn-text)]" />
              </CardDescription>
              <CardTitle className="font-display text-4xl font-[var(--display-weight)] tabular-nums text-[var(--warn-text)]">
                {pendingCount}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Requires manager action
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em]">
                <span>Approved</span>
                <CheckCircle2 className="size-4 text-[var(--ok-text)]" />
              </CardDescription>
              <CardTitle className="font-display text-4xl font-[var(--display-weight)] tabular-nums text-[var(--ok-text)]">
                {approvedCount}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-[var(--ok-text)] font-medium">
              Authorized time-off
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>Rejected</span>
                <XCircle className="size-4 text-rose-500" />
              </CardDescription>
              <CardTitle className="font-display text-4xl font-[var(--display-weight)] tabular-nums">{rejectedCount}</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Declined requests
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>Total Requests</span>
                <Calendar className="size-4 text-primary" />
              </CardDescription>
              <CardTitle className="font-display text-4xl font-[var(--display-weight)] tabular-nums">{leaveRequests.length}</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              All time request history
            </CardContent>
          </Card>
        </div>

        {/* Filter Controls */}
        <Card className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
              <Input
                placeholder="Search employee, leave type or reason..."
                className="pl-9 h-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="size-4 text-muted-foreground hidden sm:block" />
              <Select
                value={statusFilter}
                onValueChange={(val) => {
                  if (val) setStatusFilter(val);
                }}
              >
                <SelectTrigger className="w-[160px] h-9">
                  <SelectValue placeholder="Status Filter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Requests</SelectItem>
                  <SelectItem value="pending">Pending Only</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Table of Leave Requests */}
        <Card>
          <CardHeader className="px-6 py-4 border-b">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">Leave Applications</CardTitle>
                <CardDescription className="text-xs">
                  Showing {paginatedRequests.length} of {filteredRequests.length} results
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[80px]">Req #</TableHead>
                  <TableHead>Employee</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Duration / Dates</TableHead>
                  <TableHead>Days</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <RefreshCw className="size-5 animate-spin text-primary" />
                        <span>Loading leave requests...</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : paginatedRequests.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                      <div className="flex flex-col items-center justify-center gap-1">
                        <AlertCircle className="size-6 text-muted-foreground" />
                        <span className="text-sm font-medium">No leave requests found</span>
                        <span className="text-xs">Try adjusting your filters or search terms.</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedRequests.map((req) => {
                    const emp = employees[req.employeeId];
                    const days = calculateDays(req.startDate, req.endDate);
                    const isPending = req.status.toLowerCase() === "pending";
                    const isActioning = actionLoadingId === req.id;

                    return (
                      <TableRow key={req.id}>
                        <TableCell className="font-mono text-xs font-semibold">
                          #{req.id}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold">
                              {emp?.firstName ? emp.firstName[0] : <User className="size-3.5" />}
                            </div>
                            <div>
                              <div className="font-medium text-xs">
                                {emp ? `${emp.firstName} ${emp.lastName}` : `Employee #${req.employeeId}`}
                              </div>
                              <div className="text-[11px] text-muted-foreground">
                                {emp?.email || "No email on record"}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="capitalize text-xs font-normal">
                            {req.leaveType}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs">
                          <div className="font-medium">
                            {new Date(req.startDate).toLocaleDateString()}
                          </div>
                          <div className="text-[11px] text-muted-foreground">
                            to {new Date(req.endDate).toLocaleDateString()}
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="font-semibold text-xs">{days}</span>
                          <span className="text-muted-foreground text-[11px] ml-1">day{days > 1 ? "s" : ""}</span>
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate text-xs text-muted-foreground">
                          {req.reason || "—"}
                        </TableCell>
                        <TableCell>{getStatusBadge(req.status)}</TableCell>
                        <TableCell className="text-right">
                          {isPending ? (
                            <div className="flex items-center justify-end gap-1.5">
                              <Button
                                size="sm"
                                variant="default"
                                className="h-7 text-xs bg-emerald-600 hover:bg-emerald-700 text-white gap-1 px-2.5"
                                disabled={isActioning}
                                onClick={() => approveLeave(req.id)}
                              >
                                <CheckCircle2 className="size-3.5" />
                                Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-7 text-xs text-rose-600 hover:bg-rose-500/10 hover:text-rose-700 border-rose-200 dark:border-rose-900 gap-1 px-2.5"
                                disabled={isActioning}
                                onClick={() => rejectLeave(req.id)}
                              >
                                <XCircle className="size-3.5" />
                                Reject
                              </Button>
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground">Completed</span>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </CardContent>

          {/* Pagination Footer */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-3 border-t">
              <p className="text-xs text-muted-foreground">
                Page {page} of {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage(page - 1)}
                  className="h-8 gap-1 text-xs"
                >
                  <ChevronLeft className="size-3.5" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setPage(page + 1)}
                  className="h-8 gap-1 text-xs"
                >
                  Next
                  <ChevronRight className="size-3.5" />
                </Button>
              </div>
            </div>
          )}
        </Card>
      </DashboardContent>
    </div>
  );
}