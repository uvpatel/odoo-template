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
  Timer,
  Building,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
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
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ok-fill)]/25 bg-[var(--ok-fill)]/10 px-2.5 py-1 text-[12px] font-medium text-[var(--ok-text)]">
            <span className="size-1.5 rounded-full bg-[var(--ok-fill)]" aria-hidden="true" />
            Present
          </span>
        );
      case "late":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--warn-fill)]/30 bg-[var(--warn-fill)]/10 px-2.5 py-1 text-[12px] font-medium text-[var(--warn-text)]">
            <span className="size-1.5 rounded-full bg-[var(--warn-fill)]" aria-hidden="true" />
            Late Arrival
          </span>
        );
      case "on-leave":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/10 px-2.5 py-1 text-[12px] font-medium text-[var(--accent)]">
            <span className="size-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            On Leave
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-destructive/30 bg-destructive/10 px-2.5 py-1 text-[12px] font-medium text-destructive">
            <span className="size-1.5 rounded-full bg-destructive" aria-hidden="true" />
            Absent
          </span>
        );
    }
  };

  return (
    <div className="relative flex flex-1 flex-col min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <SiteHeader title="Attendance Logs" />

      <DashboardContent className="relative z-10 flex flex-1 flex-col gap-8">
        {/* ===== Page Header ===== */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[var(--rule)] pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-[#FB7185]">
              <Clock className="size-3.5" />
              <span>Real-Time Workforce Presence</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-[var(--display-weight)] leading-tight tracking-[-0.02em] text-[var(--ink)]">
              Daily Attendance & Shift Records
            </h1>
            <p className="text-[14px] leading-relaxed text-[var(--muted)] max-w-2xl">
              Live punch clock records, biometric check-ins, and automated shift duration summaries across all departments.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={fetchAttendances}
              disabled={loading}
              className="h-10 px-4 rounded-full border-[var(--rule)] bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--surface-hover)] hover:border-[#9F1239]/30 transition-all font-medium gap-2 shadow-xs"
            >
              <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>

            {/* Manual Entry Drawer */}
            <Drawer open={isDrawerOpen} onOpenChange={setDrawerOpen}>
              <DrawerTrigger
                render={
                  <Button
                    size="sm"
                    className="h-10 px-5 rounded-full bg-[#9F1239] text-[#FAF7F2] hover:bg-[#881337] active:bg-[#4C0519] transition-all font-semibold gap-2 shadow-sm hover:shadow-md"
                  />
                }
              >
                <Plus className="size-4" />
                Log Manual Punch
              </DrawerTrigger>
              <DrawerContent className="bg-[var(--bg)] border-t border-[var(--rule)] text-[var(--ink)]">
                <div className="mx-auto w-full max-w-md">
                  <DrawerHeader>
                    <DrawerTitle className="font-display text-2xl font-[var(--display-weight)]">Record Employee Attendance</DrawerTitle>
                    <DrawerDescription className="text-xs text-[var(--muted)]">
                      Manually add or correct a punch-in and punch-out timestamp.
                    </DrawerDescription>
                  </DrawerHeader>

                  <form onSubmit={handleManualSubmit} className="p-4 space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="userId" className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">Employee</Label>
                      <Select
                        value={formData.userId}
                        onValueChange={(val) => {
                          if (val) setFormData({ userId: val });
                        }}
                      >
                        <SelectTrigger id="userId" className="border-[var(--rule)] bg-[var(--surface-hover)] focus:ring-[#9F1239]">
                          <SelectValue placeholder="Select employee" />
                        </SelectTrigger>
                        <SelectContent className="bg-[var(--bg)] border-[var(--rule)]">
                          {Object.values(employees).map((emp) => (
                            <SelectItem key={emp.id} value={emp.id.toString()}>
                              {emp.firstName} {emp.lastName} ({emp.email})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="date" className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ date: e.target.value })}
                        required
                        className="border-[var(--rule)] bg-[var(--surface-hover)] focus:ring-[#9F1239]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="checkIn" className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">Check In Time</Label>
                        <Input
                          id="checkIn"
                          type="time"
                          value={formData.checkInTime}
                          onChange={(e) => setFormData({ checkInTime: e.target.value })}
                          className="border-[var(--rule)] bg-[var(--surface-hover)] focus:ring-[#9F1239]"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="checkOut" className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">Check Out Time</Label>
                        <Input
                          id="checkOut"
                          type="time"
                          value={formData.checkOutTime}
                          onChange={(e) => setFormData({ checkOutTime: e.target.value })}
                          className="border-[var(--rule)] bg-[var(--surface-hover)] focus:ring-[#9F1239]"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="status" className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">Status</Label>
                      <Select
                        value={formData.status}
                        onValueChange={(val) => {
                          if (val) setFormData({ status: val });
                        }}
                      >
                        <SelectTrigger id="status" className="border-[var(--rule)] bg-[var(--surface-hover)] focus:ring-[#9F1239]">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent className="bg-[var(--bg)] border-[var(--rule)]">
                          <SelectItem value="present">Present</SelectItem>
                          <SelectItem value="late">Late Arrival</SelectItem>
                          <SelectItem value="on-leave">On Leave</SelectItem>
                          <SelectItem value="absent">Absent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <DrawerFooter className="px-0 pt-4">
                      <Button
                        type="submit"
                        disabled={actionLoading}
                        className="h-11 rounded-full bg-[#9F1239] text-[#FAF7F2] hover:bg-[#881337] font-semibold"
                      >
                        {actionLoading ? "Saving..." : "Save Record"}
                      </Button>
                      <DrawerClose
                        render={
                          <Button variant="outline" type="button" className="h-11 rounded-full border-[var(--rule)]" />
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

        {/* ===== Live Punch Clock Feature Card (Deep Crimson Centerpiece) (§3 & §5) ===== */}
        <motion.div
          whileHover={{ scale: [null, 1.002] }}
          transition={{ duration: 0.2 }}
          className="relative overflow-hidden rounded-2xl border border-[#9F1239]/30 bg-gradient-to-br from-[#4C0519] via-[#881337] to-[#9F1239] p-7 sm:p-9 text-[#FAF7F2] shadow-[0_20px_50px_-15px_rgba(76,5,25,0.4)]"
        >
          {/* Subtle geometric pattern overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-10 bg-[radial-gradient(#FAF7F2_1px,transparent_1px)] [background-size:16px_16px]"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F2]/15 backdrop-blur-md px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FAF7F2]">
                  <Sparkles className="size-3 text-[#FDA4AF]" />
                  Live Punch Clock
                </span>
                <span className="text-[13px] text-[#FDA4AF]/90 font-medium">
                  {currentTime
                    ? currentTime.toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })
                    : ""}
                </span>
                <span className="text-xs text-[#FDA4AF]/60">· Standard Office Time (UTC+05:30)</span>
              </div>

              {/* Clock display */}
              <div className="flex items-baseline gap-3">
                <span className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.03em] tabular-nums text-[#FAF7F2] drop-shadow-sm">
                  {currentTime ? currentTime.toLocaleTimeString() : "--:--:--"}
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#FDA4AF]/80">
                  Real-Time Sync
                </span>
              </div>

              <p className="text-[13px] sm:text-[14px] text-[#FAF7F2]/80 max-w-xl leading-relaxed">
                {isCheckedIn ? (
                  <>
                    Active shift started at{" "}
                    <strong className="text-[#FAF7F2] font-semibold underline decoration-[#FDA4AF]/40 underline-offset-4">
                      {userCheckIn?.checkInTime || "Today"}
                    </strong>
                    . All work hours and milestones are logging automatically.
                  </>
                ) : (
                  "You are currently off duty. Click the action button below to start recording your shift."
                )}
              </p>
            </div>

            {/* Clock action button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {isCheckedIn ? (
                <Button
                  size="lg"
                  onClick={() => checkOut()}
                  disabled={actionLoading}
                  className="h-14 px-8 rounded-full bg-[#FAF7F2] text-[#4C0519] hover:bg-[#F4E4E8] active:scale-[0.98] transition-all font-semibold text-base shadow-lg hover:shadow-xl gap-2.5"
                >
                  <LogOut className="size-5 text-[#9F1239]" />
                  Clock Out Now
                </Button>
              ) : (
                <Button
                  size="lg"
                  onClick={() => checkIn()}
                  disabled={actionLoading}
                  className="h-14 px-8 rounded-full bg-[#FAF7F2] text-[#4C0519] hover:bg-[#F4E4E8] active:scale-[0.98] transition-all font-semibold text-base shadow-lg hover:shadow-xl gap-2.5"
                >
                  <LogIn className="size-5 text-[#9F1239]" />
                  Clock In Now
                </Button>
              )}
            </div>
          </div>
        </motion.div>

        {/* ===== Attendance Metric Cards ===== */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Present Today */}
          <div className="rounded-xl border border-[var(--rule)] bg-[var(--bg)] p-5">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              <span>Present Today</span>
              <span className="flex size-8 items-center justify-center rounded-full bg-[var(--ok-fill)]/10 text-[var(--ok-text)]">
                <CheckCircle2 className="size-4" />
              </span>
            </div>
            <div className="mt-3">
              <span className="font-display text-4xl font-[var(--display-weight)] tabular-nums text-[var(--ok-text)]">
                {presentCount}
              </span>
              <p className="mt-1 text-[12px] text-[var(--muted)]">
                On-time office &amp; remote check-ins
              </p>
            </div>
          </div>

          {/* Late Arrivals */}
          <div className="rounded-xl border border-[var(--rule)] bg-[var(--bg)] p-5">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              <span>Late Arrivals</span>
              <span className="flex size-8 items-center justify-center rounded-full bg-[var(--warn-fill)]/10 text-[var(--warn-text)]">
                <Clock3 className="size-4" />
              </span>
            </div>
            <div className="mt-3">
              <span className="font-display text-4xl font-[var(--display-weight)] tabular-nums text-[var(--warn-text)]">
                {lateCount}
              </span>
              <p className="mt-1 text-[12px] text-[var(--muted)]">
                Exceeded 15-min grace window
              </p>
            </div>
          </div>

          {/* On Leave */}
          <div className="rounded-xl border border-[var(--rule)] bg-[var(--bg)] p-5">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
              <span>On Leave</span>
              <span className="flex size-8 items-center justify-center rounded-full bg-[var(--accent)]/10 text-[var(--accent)]">
                <UserCheck className="size-4" />
              </span>
            </div>
            <div className="mt-3">
              <span className="font-display text-4xl font-[var(--display-weight)] tabular-nums text-[var(--accent)]">
                {onLeaveCount}
              </span>
              <p className="mt-1 text-[12px] text-[var(--muted)]">
                Approved casual, paid, or sick leaves
              </p>
            </div>
          </div>

          {/* Total Tracked */}
          <div className="rounded-xl border border-[var(--rule)] bg-[var(--bg)] p-5">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              <span>Total Tracked</span>
              <span className="flex size-8 items-center justify-center rounded-full bg-[var(--surface-tint)] text-[var(--ink)]">
                <CalendarCheck className="size-4" />
              </span>
            </div>
            <div className="mt-3">
              <span className="font-display text-4xl font-[var(--display-weight)] tabular-nums text-[var(--ink)]">
                {totalCount}
              </span>
              <p className="mt-1 text-[12px] text-[var(--muted)]">
                Recorded employee shifts today
              </p>
            </div>
          </div>
        </div>

        {/* ===== Search and Filter Controls (Crimson Focus & Border Polish) ===== */}
        <div className="rounded-xl border border-[var(--rule)] bg-[var(--surface-tint)]/25 p-4 sm:p-5 backdrop-blur-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[var(--muted)]" />
              <Input
                placeholder="Search by employee name, ID, or notes..."
                className="h-11 pl-10 pr-4 rounded-lg border-[var(--rule)] bg-[var(--bg)] text-[var(--ink)] placeholder:text-[var(--muted)] focus-visible:ring-2 focus-visible:ring-[#9F1239] focus-visible:border-transparent transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[13px] font-medium text-[var(--muted)] hidden sm:inline-flex items-center gap-1.5">
                <Filter className="size-4" /> Filter status:
              </span>
              <Select
                value={statusFilter}
                onValueChange={(val) => {
                  if (val) setStatusFilter(val);
                }}
              >
                <SelectTrigger className="h-11 w-[180px] rounded-lg border-[var(--rule)] bg-[var(--bg)] text-[var(--ink)] focus:ring-[#9F1239]">
                  <SelectValue placeholder="All Statuses" />
                </SelectTrigger>
                <SelectContent className="bg-[var(--bg)] border-[var(--rule)] text-[var(--ink)]">
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="present">Present</SelectItem>
                  <SelectItem value="late">Late Arrival</SelectItem>
                  <SelectItem value="on-leave">On Leave</SelectItem>
                  <SelectItem value="absent">Absent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* ===== Shift Records Table with Crimson Styling (§3 & §5) ===== */}
        <div className="overflow-hidden rounded-xl border border-[var(--rule)] bg-[var(--bg)] shadow-xs">
          <div className="flex items-center justify-between border-b border-[var(--rule)] bg-[var(--surface-hover)] px-6 py-4">
            <div>
              <h2 className="font-display text-xl font-[var(--display-weight)] text-[var(--ink)]">
                Shift Records
              </h2>
              <p className="text-[12px] text-[var(--muted)]">
                Showing {paginatedAttendances.length} of {filteredAttendances.length} shift logs
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-[var(--surface-tint)]/40 border-b border-[var(--rule)]">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[80px] text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">ID</TableHead>
                  <TableHead className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">Employee</TableHead>
                  <TableHead className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">Date</TableHead>
                  <TableHead className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">Check In</TableHead>
                  <TableHead className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">Check Out</TableHead>
                  <TableHead className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">Status</TableHead>
                  <TableHead className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="divide-y divide-[var(--rule)]">
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-36 text-center text-[var(--muted)]">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <RefreshCw className="size-5 animate-spin text-[#9F1239]" />
                        <span className="text-sm">Synchronizing shift logs...</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : paginatedAttendances.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-36 text-center text-[var(--muted)]">
                      <div className="flex flex-col items-center justify-center gap-1.5">
                        <AlertCircle className="size-6 text-[var(--muted)]" />
                        <span className="text-sm font-semibold text-[var(--ink)]">No attendance records found</span>
                        <span className="text-xs">Adjust your search query or clear the status filter.</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedAttendances.map((rec) => {
                    const emp = employees[rec.userId];
                    const initials = emp?.firstName ? `${emp.firstName[0]}${emp.lastName?.[0] || ""}` : "U";

                    return (
                      <TableRow
                        key={rec.id}
                        className="transition-colors hover:bg-[var(--surface-hover)] group"
                      >
                        <TableCell className="font-mono text-xs text-[var(--muted)]">
                          #{rec.id}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <span className="flex size-8 items-center justify-center rounded-full border border-[var(--avatar-line)] bg-[var(--surface-tint)] font-display text-xs font-semibold text-[var(--ink)] group-hover:border-[#9F1239]/40 transition-colors">
                              {initials}
                            </span>
                            <div>
                              <div className="text-[13px] font-semibold text-[var(--ink)]">
                                {emp ? `${emp.firstName} ${emp.lastName}` : `User ${rec.userId}`}
                              </div>
                              <div className="text-[11px] text-[var(--muted)]">
                                {emp?.email || "internal@dayflowflow.com"}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-xs text-[var(--ink)] font-medium">
                          {new Date(rec.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </TableCell>
                        <TableCell className="text-xs font-mono tabular-nums text-[var(--ink)]">
                          {rec.checkInTime || <span className="text-[var(--muted)]">—</span>}
                        </TableCell>
                        <TableCell className="text-xs font-mono tabular-nums text-[var(--ink)]">
                          {rec.checkOutTime || <span className="text-[var(--muted)]">—</span>}
                        </TableCell>
                        <TableCell>{getStatusBadge(rec.status)}</TableCell>
                        <TableCell className="max-w-[200px] truncate text-xs text-[var(--muted)]">
                          {rec.notes || "—"}
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination Footer */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-[var(--rule)] bg-[var(--surface-hover)]">
              <p className="text-xs text-[var(--muted)]">
                Page <strong className="text-[var(--ink)]">{page}</strong> of {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage(page - 1)}
                  className="h-8 gap-1 text-xs rounded-full border-[var(--rule)] bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--surface-tint)]"
                >
                  <ChevronLeft className="size-3.5" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setPage(page + 1)}
                  className="h-8 gap-1 text-xs rounded-full border-[var(--rule)] bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--surface-tint)]"
                >
                  Next
                  <ChevronRight className="size-3.5" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </DashboardContent>
    </div>
  );
}
