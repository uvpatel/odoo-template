"use client";

import React, { useEffect, useMemo } from "react";
import {
  CalendarClock,
  Calendar,
  Plus,
  Search,
  Filter,
  RefreshCw,
  CheckCircle2,
  Clock,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Plane,
  Sparkles,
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
import { Label } from "@/components/ui/label";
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
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

export default function TimeOffPage() {
  const leaveRequests = useLeaveStore((state) => state.leaveRequests);
  const leaveTypes = useLeaveStore((state) => state.leaveTypes);
  const balances = useLeaveStore((state) => state.balances);
  const loading = useLeaveStore((state) => state.loading);
  const actionLoading = useLeaveStore((state) => state.actionLoading);
  const searchQuery = useLeaveStore((state) => state.searchQuery);
  const statusFilter = useLeaveStore((state) => state.statusFilter);
  const page = useLeaveStore((state) => state.page);
  const limit = useLeaveStore((state) => state.limit);
  const isApplyOpen = useLeaveStore((state) => state.isApplyOpen);
  const applyForm = useLeaveStore((state) => state.applyForm);

  const setSearchQuery = useLeaveStore((state) => state.setSearchQuery);
  const setStatusFilter = useLeaveStore((state) => state.setStatusFilter);
  const setPage = useLeaveStore((state) => state.setPage);
  const setApplyOpen = useLeaveStore((state) => state.setApplyOpen);
  const setApplyForm = useLeaveStore((state) => state.setApplyForm);
  const fetchLeaveData = useLeaveStore((state) => state.fetchLeaveData);
  const applyLeave = useLeaveStore((state) => state.applyLeave);

  useEffect(() => {
    fetchLeaveData();
  }, [fetchLeaveData]);

  const filteredRequests = useMemo(() => {
    return leaveRequests.filter((req) => {
      const matchesSearch =
        req.leaveType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (req.reason && req.reason.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus =
        statusFilter === "all" ||
        req.status.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [leaveRequests, searchQuery, statusFilter]);

  const totalPages = Math.ceil(filteredRequests.length / limit) || 1;
  const paginatedRequests = useMemo(() => {
    const start = (page - 1) * limit;
    return filteredRequests.slice(start, start + limit);
  }, [filteredRequests, page, limit]);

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

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    applyLeave(1);
  };

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "approved":
        return (
          <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 gap-1 font-medium">
            <CheckCircle2 className="size-3" /> Approved
          </Badge>
        );
      case "rejected":
        return (
          <Badge variant="outline" className="border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400 gap-1 font-medium">
            <XCircle className="size-3" /> Rejected
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 gap-1 font-medium">
            <Clock className="size-3" /> Pending Review
          </Badge>
        );
    }
  };

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="Time Off & Leaves" />

      <DashboardContent className="flex flex-1 flex-col gap-6">
        {/* Page Header */}
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="type-page-title text-[var(--ink)] flex items-center gap-2.5">
              <CalendarClock className="size-6 text-primary shrink-0" />
              Time Off & Leave Quotas
            </h1>
            <p className="text-sm text-muted-foreground">
              Request leaves, track approvals, and review your annual balance allowances.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={fetchLeaveData}
              disabled={loading}
              className="gap-1.5"
            >
              <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>

            {/* Apply Leave Drawer */}
            <Drawer open={isApplyOpen} onOpenChange={setApplyOpen}>
              <DrawerTrigger
                render={
                  <Button size="sm" className="gap-1.5 shadow-sm" />
                }
              >
                <Plus className="size-4" />
                Apply for Leave
              </DrawerTrigger>
              <DrawerContent>
                <div className="mx-auto w-full max-w-md">
                  <DrawerHeader>
                    <DrawerTitle>Apply for Time Off</DrawerTitle>
                    <DrawerDescription>
                      Submit a leave request for manager authorization.
                    </DrawerDescription>
                  </DrawerHeader>

                  <form onSubmit={handleApplySubmit} className="p-4 space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="leaveType">Leave Type</Label>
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
                              {type.name.toUpperCase()} — {type.description || "Standard"}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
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
                      <Label htmlFor="reason">Reason / Comments</Label>
                      <Input
                        id="reason"
                        placeholder="e.g. Annual vacation, doctor appointment"
                        value={applyForm.reason}
                        onChange={(e) => setApplyForm({ reason: e.target.value })}
                      />
                    </div>

                    <DrawerFooter className="px-0 pt-4">
                      <Button type="submit" disabled={actionLoading}>
                        {actionLoading ? "Submitting..." : "Submit Request"}
                      </Button>
                      <DrawerClose
                        render={
                          <Button variant="outline" type="button" />
                        }
                      >
                        Cancel
                      </DrawerClose>
                    </DrawerFooter>
                  </form>
                </div>
              </DrawerContent>
            </Drawer>
          </div>
        </div>

        {/* Balance Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>Paid Annual Leave</span>
                <Plane className="size-4 text-primary" />
              </CardDescription>
              <CardTitle className="font-display text-4xl font-[var(--display-weight)] tabular-nums">{balances.paid.remaining} Days</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              {balances.paid.used} used of {balances.paid.total} quota
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>Sick Leave</span>
                <Clock className="size-4 text-emerald-500" />
              </CardDescription>
              <CardTitle className="font-display text-4xl font-[var(--display-weight)] tabular-nums">{balances.sick.remaining} Days</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              {balances.sick.used} used of {balances.sick.total} quota
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>Casual Leave</span>
                <Calendar className="size-4 text-amber-500" />
              </CardDescription>
              <CardTitle className="font-display text-4xl font-[var(--display-weight)] tabular-nums">{balances.casual.remaining} Days</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              {balances.casual.used} used of {balances.casual.total} quota
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>Unpaid Leave</span>
                <Sparkles className="size-4 text-muted-foreground" />
              </CardDescription>
              <CardTitle className="font-display text-4xl font-[var(--display-weight)] tabular-nums">{balances.unpaid.remaining} Days</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Flexible allowance
            </CardContent>
          </Card>
        </div>

        {/* Filter Controls */}
        <Card className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
              <Input
                placeholder="Search by leave type or reason..."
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
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Leave Requests Table */}
        <Card>
          <CardHeader className="px-6 py-4 border-b">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">My Leave History</CardTitle>
                <CardDescription className="text-xs">
                  Showing {paginatedRequests.length} of {filteredRequests.length} applications
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[80px]">ID</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead>Days</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <RefreshCw className="size-5 animate-spin text-primary" />
                        <span>Loading applications...</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : paginatedRequests.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                      <div className="flex flex-col items-center justify-center gap-1">
                        <Calendar className="size-6 text-muted-foreground" />
                        <span className="text-sm font-medium">No leave requests found</span>
                        <span className="text-xs">Apply for time off when needed using the button above.</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedRequests.map((req) => {
                    const days = calculateDays(req.startDate, req.endDate);
                    return (
                      <TableRow key={req.id}>
                        <TableCell className="font-mono text-xs text-muted-foreground">
                          #{req.id}
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="capitalize text-xs font-normal">
                            {req.leaveType}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs font-medium">
                          {new Date(req.startDate).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-xs font-medium">
                          {new Date(req.endDate).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <span className="font-semibold text-xs">{days}</span>
                          <span className="text-muted-foreground text-[11px] ml-1">day{days > 1 ? "s" : ""}</span>
                        </TableCell>
                        <TableCell className="max-w-[240px] truncate text-xs text-muted-foreground">
                          {req.reason || "—"}
                        </TableCell>
                        <TableCell>{getStatusBadge(req.status)}</TableCell>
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