"use client";

import React, { useEffect, useState, useMemo } from "react";
import {
  CalendarCheck,
  Clock,
  LogIn,
  LogOut,
  Search,
  Filter,
  RefreshCw,
  Plus,
  CheckCircle2,
  AlertCircle,
  Clock3,
  UserCheck,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { useAttendanceStore } from "@/stores/use-attendance-store";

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

export default function AttendancePage() {
  const attendances = useAttendanceStore((state) => state.attendances);
  const employees = useAttendanceStore((state) => state.employees);
  const loading = useAttendanceStore((state) => state.loading);
  const actionLoading = useAttendanceStore((state) => state.actionLoading);
  const userCheckIn = useAttendanceStore((state) => state.userCheckIn);
  const isCheckedIn = useAttendanceStore((state) => state.isCheckedIn);
  const searchQuery = useAttendanceStore((state) => state.searchQuery);
  const statusFilter = useAttendanceStore((state) => state.statusFilter);
  const page = useAttendanceStore((state) => state.page);
  const limit = useAttendanceStore((state) => state.limit);
  const isDrawerOpen = useAttendanceStore((state) => state.isDrawerOpen);
  const formData = useAttendanceStore((state) => state.formData);

  const setSearchQuery = useAttendanceStore((state) => state.setSearchQuery);
  const setStatusFilter = useAttendanceStore((state) => state.setStatusFilter);
  const setPage = useAttendanceStore((state) => state.setPage);
  const setDrawerOpen = useAttendanceStore((state) => state.setDrawerOpen);
  const setFormData = useAttendanceStore((state) => state.setFormData);
  const fetchAttendances = useAttendanceStore((state) => state.fetchAttendances);
  const checkIn = useAttendanceStore((state) => state.checkIn);
  const checkOut = useAttendanceStore((state) => state.checkOut);
  const createManualEntry = useAttendanceStore((state) => state.createManualEntry);

  const [currentTime, setCurrentTime] = useState<Date | null>(null);

  useEffect(() => {
    setCurrentTime(new Date());
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    fetchAttendances();
    return () => clearInterval(timer);
  }, [fetchAttendances]);

  // Filtered & Paginated records
  const filteredAttendances = useMemo(() => {
    return attendances.filter((record) => {
      const emp = employees[record.userId];
      const fullName = emp ? `${emp.firstName} ${emp.lastName}`.toLowerCase() : "";
      const matchesSearch =
        fullName.includes(searchQuery.toLowerCase()) ||
        record.userId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (record.notes && record.notes.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus =
        statusFilter === "all" ||
        record.status.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [attendances, employees, searchQuery, statusFilter]);

  const totalPages = Math.ceil(filteredAttendances.length / limit) || 1;
  const paginatedAttendances = useMemo(() => {
    const start = (page - 1) * limit;
    return filteredAttendances.slice(start, start + limit);
  }, [filteredAttendances, page, limit]);

  // Metrics
  const presentCount = attendances.filter((a) => a.status === "present").length;
  const lateCount = attendances.filter((a) => a.status === "late").length;
  const onLeaveCount = attendances.filter((a) => a.status === "on-leave").length;
  const totalCount = attendances.length;

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createManualEntry();
  };

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "present":
        return (
          <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 gap-1 font-medium">
            <CheckCircle2 className="size-3" /> Present
          </Badge>
        );
      case "late":
        return (
          <Badge variant="outline" className="border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 gap-1 font-medium">
            <Clock3 className="size-3" /> Late Arrival
          </Badge>
        );
      case "on-leave":
        return (
          <Badge variant="outline" className="border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400 gap-1 font-medium">
            <UserCheck className="size-3" /> On Leave
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400 gap-1 font-medium">
            <AlertCircle className="size-3" /> Absent
          </Badge>
        );
    }
  };

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="Attendance Logs" />

      <div className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8">
        {/* Page Header */}
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl flex items-center gap-2">
              <CalendarCheck className="size-7 text-primary" />
              Daily Attendance & Shift Records
            </h1>
            <p className="text-sm text-muted-foreground">
              Live punch clock records, biometric check-ins, and shift duration summaries.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={fetchAttendances}
              disabled={loading}
              className="gap-1.5"
            >
              <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>

            {/* Manual Entry Drawer */}
            <Drawer open={isDrawerOpen} onOpenChange={setDrawerOpen}>
              <DrawerTrigger
                render={
                  <Button size="sm" className="gap-1.5 shadow-sm" />
                }
              >
                <Plus className="size-4" />
                Log Manual Punch
              </DrawerTrigger>
              <DrawerContent>
                <div className="mx-auto w-full max-w-md">
                  <DrawerHeader>
                    <DrawerTitle>Record Employee Attendance</DrawerTitle>
                    <DrawerDescription>
                      Manually add or correct a punch-in and punch-out timestamp.
                    </DrawerDescription>
                  </DrawerHeader>

                  <form onSubmit={handleManualSubmit} className="p-4 space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="userId">Employee</Label>
                      <Select
                        value={formData.userId}
                        onValueChange={(val) => {
                          if (val) setFormData({ userId: val });
                        }}
                      >
                        <SelectTrigger id="userId">
                          <SelectValue placeholder="Select employee" />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.values(employees).map((emp) => (
                            <SelectItem key={emp.id} value={emp.id.toString()}>
                              {emp.firstName} {emp.lastName} ({emp.email})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="date">Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ date: e.target.value })}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="checkIn">Check In Time</Label>
                        <Input
                          id="checkIn"
                          type="time"
                          value={formData.checkInTime}
                          onChange={(e) => setFormData({ checkInTime: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="checkOut">Check Out Time</Label>
                        <Input
                          id="checkOut"
                          type="time"
                          value={formData.checkOutTime}
                          onChange={(e) => setFormData({ checkOutTime: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="status">Status</Label>
                      <Select
                        value={formData.status}
                        onValueChange={(val) => {
                          if (val) setFormData({ status: val });
                        }}
                      >
                        <SelectTrigger id="status">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="present">Present</SelectItem>
                          <SelectItem value="late">Late Arrival</SelectItem>
                          <SelectItem value="on-leave">On Leave</SelectItem>
                          <SelectItem value="absent">Absent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <DrawerFooter className="px-0 pt-4">
                      <Button type="submit" disabled={actionLoading}>
                        {actionLoading ? "Saving..." : "Save Record"}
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

        {/* Live Punch Status Card */}
        <Card className="border-primary/20 bg-linear-to-r from-primary/5 via-primary/10 to-transparent">
          <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="border-primary/40 bg-background text-primary gap-1">
                  <Sparkles className="size-3" /> Live Punch Clock
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {currentTime ? currentTime.toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" }) : ""}
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-2xl font-bold tracking-tight sm:text-3xl text-foreground">
                  {currentTime ? currentTime.toLocaleTimeString() : "--:--:--"}
                </span>
                <span className="text-xs text-muted-foreground">Standard Office Time</span>
              </div>
              <p className="text-xs text-muted-foreground">
                {isCheckedIn
                  ? `Clocked in at ${userCheckIn?.checkInTime || "Today"}. Ready to clock out when you end shift.`
                  : "You are currently off duty. Punch in to begin tracking your work hours."}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {isCheckedIn ? (
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => checkOut()}
                  disabled={actionLoading}
                  className="gap-2 border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 font-semibold"
                >
                  <LogOut className="size-4" />
                  Clock Out Now
                </Button>
              ) : (
                <Button
                  size="lg"
                  onClick={() => checkIn()}
                  disabled={actionLoading}
                  className="gap-2 shadow-md font-semibold"
                >
                  <LogIn className="size-4" />
                  Clock In Now
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Summary Metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>Present Today</span>
                <CheckCircle2 className="size-4 text-emerald-500" />
              </CardDescription>
              <CardTitle className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                {presentCount}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              On-time check-ins
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>Late Arrivals</span>
                <Clock3 className="size-4 text-amber-500" />
              </CardDescription>
              <CardTitle className="text-3xl font-bold text-amber-600 dark:text-amber-400">
                {lateCount}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Past grace threshold
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>On Leave</span>
                <UserCheck className="size-4 text-blue-500" />
              </CardDescription>
              <CardTitle className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {onLeaveCount}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Approved time-off
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>Total Tracked</span>
                <CalendarCheck className="size-4 text-primary" />
              </CardDescription>
              <CardTitle className="text-3xl font-bold">{totalCount}</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Recorded shifts
            </CardContent>
          </Card>
        </div>

        {/* Filter Controls */}
        <Card className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
              <Input
                placeholder="Search by employee name or notes..."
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
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="present">Present</SelectItem>
                  <SelectItem value="late">Late Arrival</SelectItem>
                  <SelectItem value="on-leave">On Leave</SelectItem>
                  <SelectItem value="absent">Absent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Attendance Table */}
        <Card>
          <CardHeader className="px-6 py-4 border-b">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">Shift Records</CardTitle>
                <CardDescription className="text-xs">
                  Showing {paginatedAttendances.length} of {filteredAttendances.length} shift logs
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[80px]">ID</TableHead>
                  <TableHead>Employee</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Check In</TableHead>
                  <TableHead>Check Out</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <RefreshCw className="size-5 animate-spin text-primary" />
                        <span>Loading shift logs...</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : paginatedAttendances.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                      <div className="flex flex-col items-center justify-center gap-1">
                        <AlertCircle className="size-6 text-muted-foreground" />
                        <span className="text-sm font-medium">No attendance records found</span>
                        <span className="text-xs">Try clearing filters or log a new shift.</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedAttendances.map((rec) => {
                    const emp = employees[rec.userId];
                    return (
                      <TableRow key={rec.id}>
                        <TableCell className="font-mono text-xs text-muted-foreground">
                          #{rec.id}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold">
                              {emp?.firstName ? emp.firstName[0] : "U"}
                            </div>
                            <div>
                              <div className="font-medium text-xs">
                                {emp ? `${emp.firstName} ${emp.lastName}` : `User ${rec.userId}`}
                              </div>
                              <div className="text-[11px] text-muted-foreground">
                                {emp?.email || "internal"}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-xs font-medium">
                          {new Date(rec.date).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-xs font-mono">
                          {rec.checkInTime || <span className="text-muted-foreground">—</span>}
                        </TableCell>
                        <TableCell className="text-xs font-mono">
                          {rec.checkOutTime || <span className="text-muted-foreground">—</span>}
                        </TableCell>
                        <TableCell>{getStatusBadge(rec.status)}</TableCell>
                        <TableCell className="max-w-[200px] truncate text-xs text-muted-foreground">
                          {rec.notes || "—"}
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
      </div>
    </div>
  );
}
