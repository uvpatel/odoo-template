"use client";

import * as React from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Banknote,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Coffee,
  FileClock,
  LoaderCircle,
  LogIn,
  LogOut,
  Plane,
  ShieldCheck,
  UserRoundCheck,
  UsersRound,
  WalletCards,
  type LucideIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useAttendanceStore } from "@/stores/use-attendance-store";
import { useAuthStore } from "@/stores/use-auth-store";
import { useEmployeeStore } from "@/stores/use-employee-store";
import { useLeaveStore } from "@/stores/use-leave-store";
import { usePayrollStore } from "@/stores/use-payroll-store";

const DAY_START = 8;
const SHIFT_START = 9;
const LUNCH_START = 13;
const DAY_END = 18;
const DAYLINE_HOURS = [8, 10, 12, 14, 16, 18];

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
});

const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
});

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const surfaceClass =
  "rounded-2xl border border-[#dce5df] bg-white text-[#17231f] shadow-[0_10px_30px_-24px_rgba(23,35,31,0.45)] ring-0 dark:border-[#2a3933] dark:bg-[#17201d] dark:text-[#eaf0ec]";

type Tone = "gold" | "teal" | "coral";

type ActivityItem = {
  id: string;
  title: string;
  description: string;
  meta: string;
  href: string;
  icon: LucideIcon;
  tone: Tone;
  dateTime?: string;
};

const toneStyles: Record<
  Tone,
  { icon: string; badge: string }
> = {
  gold: {
    icon: "bg-[#e3aa35]/16 text-[#805b09] dark:bg-[#e3aa35]/18 dark:text-[#f2c969]",
    badge:
      "border-[#e3aa35]/30 bg-[#e3aa35]/12 text-[#725005] dark:text-[#f2c969]",
  },
  teal: {
    icon: "bg-[#0f766e]/12 text-[#0f766e] dark:bg-[#63c7b3]/12 dark:text-[#63c7b3]",
    badge:
      "border-[#0f766e]/25 bg-[#0f766e]/8 text-[#0f766e] dark:text-[#63c7b3]",
  },
  coral: {
    icon: "bg-[#b94b3f]/10 text-[#a33f35] dark:bg-[#e98577]/12 dark:text-[#e98577]",
    badge:
      "border-[#b94b3f]/25 bg-[#b94b3f]/8 text-[#a33f35] dark:text-[#e98577]",
  },
};

function getInitials(firstName?: string, lastName?: string) {
  return `${firstName?.[0] ?? "U"}${lastName?.[0] ?? ""}`.toUpperCase();
}

function parseClockHour(value?: string | null) {
  if (!value) return SHIFT_START;

  const match = value.trim().match(/^(\d{1,2}):(\d{2})(?:\s*([AP]M))?$/i);
  if (!match) return SHIFT_START;

  let hour = Number(match[1]);
  const minute = Number(match[2]);
  const period = match[3]?.toUpperCase();

  if (period === "PM" && hour !== 12) hour += 12;
  if (period === "AM" && hour === 12) hour = 0;

  return hour + minute / 60;
}

function toDaylinePercent(hour: number) {
  const clamped = Math.min(Math.max(hour, DAY_START), DAY_END);
  return ((clamped - DAY_START) / (DAY_END - DAY_START)) * 100;
}

function formatDateRange(start: string, end: string) {
  const startDate = new Date(`${start}T00:00:00`);
  const endDate = new Date(`${end}T00:00:00`);

  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    return "Dates pending";
  }

  if (start === end) return shortDateFormatter.format(startDate);
  return `${shortDateFormatter.format(startDate)}–${shortDateFormatter.format(endDate)}`;
}

function ActionLink({
  href,
  icon: Icon,
  label,
  description,
  count,
  tone,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
  description: string;
  count: number;
  tone: Tone;
}) {
  const styles = toneStyles[tone];

  return (
    <Link
      href={href}
      className="group flex min-h-16 items-center gap-3 rounded-xl border border-transparent px-2 py-2.5 transition-colors hover:border-[#dce5df] hover:bg-[#f3f7f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e] focus-visible:ring-offset-2 motion-reduce:transition-none dark:hover:border-[#2a3933] dark:hover:bg-white/[0.035] dark:focus-visible:ring-offset-[#17201d]"
    >
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-xl",
          styles.icon
        )}
      >
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold tracking-[-0.01em]">
          {label}
        </span>
        <span className="mt-0.5 block truncate text-xs text-[#607068] dark:text-[#9aaba3]">
          {description}
        </span>
      </span>
      <Badge variant="outline" className={cn("tabular-nums", styles.badge)}>
        {count}
      </Badge>
      <ArrowUpRight
        className="size-4 shrink-0 text-[#84918b] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none dark:text-[#84948c]"
        aria-hidden="true"
      />
    </Link>
  );
}

function BalanceRow({
  label,
  remaining,
  total,
  accent,
}: {
  label: string;
  remaining: number;
  total: number;
  accent: string;
}) {
  const percent = total > 0 ? Math.min((remaining / total) * 100, 100) : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3 text-xs">
        <span className="font-medium text-[#405048] dark:text-[#c7d2cc]">
          {label}
        </span>
        <span className="font-mono tabular-nums text-[#607068] dark:text-[#9aaba3]">
          <strong className="font-semibold text-[#17231f] dark:text-[#eaf0ec]">
            {remaining}
          </strong>
          /{total} days
        </span>
      </div>
      <div
        className="h-1.5 overflow-hidden rounded-full bg-[#e8eeea] dark:bg-white/8"
        role="progressbar"
        aria-label={`${label}: ${remaining} of ${total} days remaining`}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={remaining}
      >
        <div
          className={cn("h-full rounded-full", accent)}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

function ActivityRow({ item }: { item: ActivityItem }) {
  const styles = toneStyles[item.tone];

  return (
    <li>
      <Link
        href={item.href}
        className="group grid min-h-16 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-[#f3f7f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e] focus-visible:ring-offset-2 motion-reduce:transition-none dark:hover:bg-white/[0.035] dark:focus-visible:ring-offset-[#17201d]"
      >
        <span
          className={cn(
            "flex size-9 items-center justify-center rounded-full",
            styles.icon
          )}
        >
          <item.icon className="size-4" aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold tracking-[-0.01em]">
            {item.title}
          </span>
          <span className="mt-0.5 block truncate text-xs text-[#607068] dark:text-[#9aaba3]">
            {item.description}
          </span>
        </span>
        <span className="flex items-center gap-2 text-right">
          {item.dateTime ? (
            <time
              dateTime={item.dateTime}
              className="hidden text-xs text-[#6f7e77] sm:inline dark:text-[#91a098]"
            >
              {item.meta}
            </time>
          ) : (
            <span className="hidden text-xs text-[#6f7e77] sm:inline dark:text-[#91a098]">
              {item.meta}
            </span>
          )}
          <ArrowUpRight
            className="size-4 text-[#84918b] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none dark:text-[#84948c]"
            aria-hidden="true"
          />
        </span>
      </Link>
    </li>
  );
}

export default function DaylineLedger() {
  const user = useAuthStore((state) => state.user);

  const attendances = useAttendanceStore((state) => state.attendances);
  const attendanceEmployees = useAttendanceStore((state) => state.employees);
  const currentUserId = useAttendanceStore((state) => state.currentUserId);
  const userCheckIn = useAttendanceStore((state) => state.userCheckIn);
  const isCheckedIn = useAttendanceStore((state) => state.isCheckedIn);
  const actionLoading = useAttendanceStore((state) => state.actionLoading);
  const checkIn = useAttendanceStore((state) => state.checkIn);
  const checkOut = useAttendanceStore((state) => state.checkOut);

  const leaveRequests = useLeaveStore((state) => state.leaveRequests);
  const leaveEmployees = useLeaveStore((state) => state.employees);
  const balances = useLeaveStore((state) => state.balances);
  const employees = useEmployeeStore((state) => state.employees);
  const payslips = usePayrollStore((state) => state.payslips);
  const selectedPeriod = usePayrollStore((state) => state.selectedPeriod);

  const [now, setNow] = React.useState<Date | null>(null);

  React.useEffect(() => {
    const initialTick = window.setTimeout(() => setNow(new Date()), 0);
    const minuteTick = window.setInterval(() => setNow(new Date()), 60_000);

    return () => {
      window.clearTimeout(initialTick);
      window.clearInterval(minuteTick);
    };
  }, []);

  const role = user?.role ?? "Employee";
  const isManager = /admin|hr|manager/i.test(role);
  const firstName = user?.name?.trim().split(/\s+/)[0] || "there";
  const employeeId = Number(currentUserId);

  const greeting = !now
    ? "Welcome back"
    : now.getHours() < 12
      ? "Good morning"
      : now.getHours() < 17
        ? "Good afternoon"
        : "Good evening";

  const pendingLeaves = leaveRequests.filter(
    (request) => request.status.toLowerCase() === "pending"
  );
  const ownPendingLeaves = pendingLeaves.filter(
    (request) => request.employeeId === employeeId
  );
  const leaveQueueCount = isManager
    ? pendingLeaves.length
    : ownPendingLeaves.length;

  const presentCount = attendances.filter(
    (record) => record.status.toLowerCase() === "present"
  ).length;
  const lateCount = attendances.filter(
    (record) => record.status.toLowerCase() === "late"
  ).length;
  const awayCount = attendances.filter(
    (record) => record.status.toLowerCase() === "on-leave"
  ).length;
  const absentCount = Math.max(
    attendances.length - presentCount - lateCount - awayCount,
    0
  );
  const onDutyCount = presentCount + lateCount;
  const attendancePercent = attendances.length
    ? Math.round((onDutyCount / attendances.length) * 100)
    : 0;

  const peopleAwayCount =
    employees.filter((employee) => employee.status === "on-leave").length ||
    awayCount;
  const draftCount = payslips.filter((item) => item.status === "draft").length;
  const processedCount = payslips.filter(
    (item) => item.status === "processed"
  ).length;
  const paidCount = payslips.filter((item) => item.status === "paid").length;
  const payrollTotal = payslips.reduce(
    (total, item) => total + item.netSalary,
    0
  );

  const currentHour = now
    ? now.getHours() + now.getMinutes() / 60
    : SHIFT_START;
  const currentPercent = toDaylinePercent(currentHour);
  const checkInPercent = toDaylinePercent(
    parseClockHour(userCheckIn?.checkInTime)
  );
  const shiftStartPercent = toDaylinePercent(SHIFT_START);
  const lunchPercent = toDaylinePercent(LUNCH_START);

  const nextMilestone = !now
    ? "Workday loading"
    : currentHour < SHIFT_START
      ? "Shift starts at 9:00 AM"
      : currentHour < LUNCH_START
        ? "Lunch window at 1:00 PM"
        : currentHour < DAY_END
          ? "Shift ends at 6:00 PM"
          : "Today’s shift is complete";

  const clockStatus = isCheckedIn
    ? `Clocked in ${userCheckIn?.checkInTime ?? "today"}`
    : "Ready to begin your shift";

  const handleClockToggle = async () => {
    if (isCheckedIn) {
      await checkOut();
      return;
    }
    await checkIn();
  };

  const recentActivities: ActivityItem[] = [];
  const ownAttendance = attendances.find(
    (record) => record.userId === currentUserId
  );

  if (ownAttendance) {
    recentActivities.push({
      id: `attendance-${ownAttendance.id}`,
      title: isCheckedIn ? "Your shift is in progress" : "Your shift was recorded",
      description: isCheckedIn
        ? `Checked in at ${ownAttendance.checkInTime ?? "today"}`
        : `${ownAttendance.checkInTime ?? "—"} to ${ownAttendance.checkOutTime ?? "—"}`,
      meta: "Today",
      href: "/attendance/daily",
      icon: Activity,
      tone: "teal",
      dateTime: ownAttendance.date,
    });
  }

  pendingLeaves.slice(0, 2).forEach((request) => {
    const employee = leaveEmployees[request.employeeId];
    const employeeName = employee
      ? `${employee.firstName} ${employee.lastName}`
      : `Employee #${request.employeeId}`;

    recentActivities.push({
      id: `leave-${request.id}`,
      title: isManager ? "Leave request needs review" : "Leave request is pending",
      description: `${employeeName} · ${request.leaveType} leave · ${formatDateRange(request.startDate, request.endDate)}`,
      meta: request.createdAt
        ? shortDateFormatter.format(new Date(request.createdAt))
        : "Pending",
      href: isManager ? "/approvals/leave" : "/time-off",
      icon: FileClock,
      tone: "gold",
      dateTime: request.createdAt,
    });
  });

  const latestPayslip = payslips[0];
  if (latestPayslip) {
    recentActivities.push({
      id: `payroll-${latestPayslip.id}`,
      title: `${latestPayslip.month} payslip ${latestPayslip.status}`,
      description: `${latestPayslip.employeeName} · ${currencyFormatter.format(latestPayslip.netSalary)} net pay`,
      meta: latestPayslip.paymentDate
        ? shortDateFormatter.format(
            new Date(`${latestPayslip.paymentDate}T00:00:00`)
          )
        : selectedPeriod,
      href: "/payroll",
      icon: Banknote,
      tone: latestPayslip.status === "paid" ? "teal" : "coral",
      dateTime: latestPayslip.paymentDate,
    });
  }

  const approvedLeave = leaveRequests.find(
    (request) => request.status.toLowerCase() === "approved"
  );
  if (approvedLeave) {
    recentActivities.push({
      id: `approved-${approvedLeave.id}`,
      title: "Leave request approved",
      description: `${approvedLeave.leaveType} leave · ${formatDateRange(approvedLeave.startDate, approvedLeave.endDate)}`,
      meta: "Approved",
      href: "/time-off",
      icon: CheckCircle2,
      tone: "teal",
      dateTime: approvedLeave.createdAt,
    });
  }

  return (
    <section
      aria-labelledby="dashboard-heading"
      className="-mx-4 min-h-full bg-[#f3f7f4] px-4 py-5 text-[#17231f] dark:bg-[#101714] dark:text-[#eaf0ec] sm:py-6 lg:px-6 lg:py-8"
    >
      <div className="mx-auto w-full max-w-[1440px] space-y-5 lg:space-y-6">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="border-[#0f766e]/25 bg-[#0f766e]/8 text-[#0f766e] dark:border-[#63c7b3]/20 dark:bg-[#63c7b3]/8 dark:text-[#63c7b3]"
              >
                <ShieldCheck className="size-3" aria-hidden="true" />
                {role}
              </Badge>
              {now && (
                <time
                  dateTime={now.toISOString()}
                  className="text-xs font-medium text-[#607068] dark:text-[#9aaba3]"
                >
                  {dateFormatter.format(now)}
                </time>
              )}
            </div>
            <h1
              id="dashboard-heading"
              className="text-pretty text-3xl font-semibold tracking-[-0.045em] sm:text-4xl"
            >
              {greeting}, {firstName}.
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-6 text-[#607068] dark:text-[#9aaba3]">
              Your people, time, and payroll are aligned for today.
            </p>
          </div>

          <div className="flex items-center gap-3 sm:justify-end">
            <div className="min-w-0 text-right">
              <time
                dateTime={now?.toISOString()}
                className="block font-mono text-lg font-semibold tabular-nums tracking-[-0.03em]"
              >
                {now ? timeFormatter.format(now) : "--:--"}
              </time>
              <span
                aria-live="polite"
                className="block truncate text-xs text-[#607068] dark:text-[#9aaba3]"
              >
                {clockStatus}
              </span>
            </div>
            <Button
              type="button"
              onClick={handleClockToggle}
              disabled={actionLoading}
              aria-busy={actionLoading}
              variant={isCheckedIn ? "outline" : "default"}
              className={cn(
                "h-11 min-w-28 gap-2 rounded-xl px-4 font-semibold shadow-none motion-reduce:transition-none",
                isCheckedIn
                  ? "border-[#0f766e]/30 bg-white text-[#0f766e] hover:bg-[#0f766e]/6 dark:bg-[#17201d] dark:text-[#63c7b3] dark:hover:bg-[#63c7b3]/8"
                  : "bg-[#0f766e] text-white hover:bg-[#0b625c]"
              )}
            >
              {actionLoading ? (
                <LoaderCircle
                  className="size-4 animate-spin motion-reduce:animate-none"
                  aria-hidden="true"
                />
              ) : isCheckedIn ? (
                <LogOut className="size-4" aria-hidden="true" />
              ) : (
                <LogIn className="size-4" aria-hidden="true" />
              )}
              {actionLoading
                ? "Updating"
                : isCheckedIn
                  ? "Clock out"
                  : "Clock in"}
            </Button>
          </div>
        </header>

        <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
          <Card className={cn(surfaceClass, "lg:col-span-8")}>
            <CardHeader className="gap-3 border-b border-[#e4ebe7] pb-4 dark:border-white/8 sm:grid-cols-[1fr_auto]">
              <div>
                <div className="mb-1 flex items-center gap-2">
                  <span className="size-2 rounded-full bg-[#e3aa35]" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#74612f] dark:text-[#d7b961]">
                    Today’s alignment
                  </p>
                </div>
                <h2 className="text-xl font-semibold tracking-[-0.025em]">
                  Your Dayline
                </h2>
                <p className="mt-1 text-sm text-[#607068] dark:text-[#9aaba3]">
                  {nextMilestone}
                </p>
              </div>
              <Badge
                variant="outline"
                className={cn(
                  "w-fit self-start",
                  isCheckedIn
                    ? "border-[#0f766e]/25 bg-[#0f766e]/8 text-[#0f766e] dark:text-[#63c7b3]"
                    : "border-[#e3aa35]/30 bg-[#e3aa35]/10 text-[#725005] dark:text-[#f2c969]"
                )}
              >
                <Clock3 className="size-3" aria-hidden="true" />
                {isCheckedIn ? "Shift active" : "Off duty"}
              </Badge>
            </CardHeader>
            <CardContent className="pt-5 sm:pt-6">
              <p className="sr-only">
                Workday timeline from 8 AM to 6 PM. {clockStatus}. {nextMilestone}.
              </p>

              <div className="hidden md:block" aria-hidden="true">
                <div className="grid grid-cols-6 text-[11px] font-medium tabular-nums text-[#7b8982] dark:text-[#82928a]">
                  {DAYLINE_HOURS.map((hour) => (
                    <span
                      key={hour}
                      className={cn(
                        "font-mono",
                        hour === DAY_END ? "text-right" : "text-left"
                      )}
                    >
                      {String(hour).padStart(2, "0")}:00
                    </span>
                  ))}
                </div>

                <div className="relative mt-3 h-28">
                  <div className="absolute inset-x-0 top-9 h-px bg-[#cbd7d0] dark:bg-[#34463e]" />
                  <div className="absolute inset-x-0 top-6 grid h-7 grid-cols-6">
                    {DAYLINE_HOURS.map((hour) => (
                      <span
                        key={hour}
                        className="border-l border-[#dce5df] first:border-l-0 last:border-r dark:border-[#2a3933]"
                      />
                    ))}
                  </div>
                  <div
                    className="absolute top-[32px] h-2 rounded-full bg-[#0f766e]/20 dark:bg-[#63c7b3]/20"
                    style={{ left: `${shiftStartPercent}%`, right: 0 }}
                  />
                  <div
                    className="absolute top-[27px] size-[18px] -translate-x-1/2 rounded-full border-4 border-white bg-[#0f766e] shadow-sm dark:border-[#17201d] dark:bg-[#63c7b3]"
                    style={{ left: `${checkInPercent}%` }}
                  />
                  <div
                    className="absolute top-[30px] size-3 -translate-x-1/2 rounded-full border-2 border-white bg-[#e3aa35] dark:border-[#17201d]"
                    style={{ left: `${lunchPercent}%` }}
                  />
                  {now && (
                    <div
                      className="absolute top-0 h-[76px] -translate-x-1/2 transition-[left] duration-500 motion-reduce:transition-none"
                      style={{ left: `${currentPercent}%` }}
                    >
                      <span className="absolute left-1/2 top-0 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#e3aa35] px-2 py-1 font-mono text-[10px] font-bold tabular-nums text-[#3d2c04] shadow-sm">
                        {timeFormatter.format(now)}
                      </span>
                      <span className="absolute left-1/2 top-6 h-14 w-px -translate-x-1/2 bg-[#e3aa35]" />
                    </div>
                  )}
                  <div
                    className="absolute top-14 -translate-x-1/2 text-center"
                    style={{ left: `${checkInPercent}%` }}
                  >
                    <p className="text-xs font-semibold">Clock in</p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#6f7e77] dark:text-[#91a098]">
                      {userCheckIn?.checkInTime ?? "9:00 AM"}
                    </p>
                  </div>
                  <div
                    className="absolute top-14 -translate-x-1/2 text-center"
                    style={{ left: `${lunchPercent}%` }}
                  >
                    <p className="text-xs font-semibold">Lunch</p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#6f7e77] dark:text-[#91a098]">
                      1:00 PM
                    </p>
                  </div>
                  <div className="absolute right-0 top-14 text-right">
                    <p className="text-xs font-semibold">Shift end</p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#6f7e77] dark:text-[#91a098]">
                      6:00 PM
                    </p>
                  </div>
                </div>
              </div>

              <ol className="relative space-y-0 md:hidden">
                <span
                  className="absolute bottom-5 left-[15px] top-5 w-px bg-[#d2ddd7] dark:bg-[#34463e]"
                  aria-hidden="true"
                />
                <li className="relative grid grid-cols-[32px_1fr] gap-3 pb-5">
                  <span className="z-10 mt-0.5 size-8 rounded-full border-[7px] border-white bg-[#0f766e] dark:border-[#17201d] dark:bg-[#63c7b3]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0f766e] dark:text-[#63c7b3]">
                      Start
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      Clocked in {userCheckIn?.checkInTime ?? "9:00 AM"}
                    </p>
                  </div>
                </li>
                <li className="relative grid grid-cols-[32px_1fr] gap-3 pb-5">
                  <span className="z-10 mt-0.5 size-8 rounded-full border-[7px] border-white bg-[#e3aa35] dark:border-[#17201d]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#725005] dark:text-[#f2c969]">
                      Now
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {now ? timeFormatter.format(now) : "Syncing your workday"}
                    </p>
                    <p className="mt-0.5 text-xs text-[#607068] dark:text-[#9aaba3]">
                      {isCheckedIn ? "Shift in progress" : "Currently off duty"}
                    </p>
                  </div>
                </li>
                <li className="relative grid grid-cols-[32px_1fr] gap-3">
                  <span className="z-10 mt-0.5 flex size-8 items-center justify-center rounded-full border border-[#d2ddd7] bg-white dark:border-[#34463e] dark:bg-[#17201d]">
                    <Coffee className="size-3.5 text-[#6f7e77] dark:text-[#91a098]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6f7e77] dark:text-[#91a098]">
                      Next
                    </p>
                    <p className="mt-1 text-sm font-semibold">{nextMilestone}</p>
                  </div>
                </li>
              </ol>
            </CardContent>
          </Card>

          <Card className={cn(surfaceClass, "lg:col-span-4")}>
            <CardHeader className="border-b border-[#e4ebe7] pb-4 dark:border-white/8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#74612f] dark:text-[#d7b961]">
                    Action queue
                  </p>
                  <h2 className="mt-1 text-xl font-semibold tracking-[-0.025em]">
                    {isManager ? "Needs attention" : "Your next steps"}
                  </h2>
                </div>
                <span className="flex size-9 items-center justify-center rounded-full bg-[#e3aa35]/14 font-mono text-sm font-bold text-[#725005] dark:text-[#f2c969]">
                  {leaveQueueCount + peopleAwayCount + draftCount}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-1 pt-2">
              <ActionLink
                href={isManager ? "/approvals/leave" : "/time-off"}
                icon={FileClock}
                label={isManager ? "Leave approvals" : "Leave requests"}
                description={
                  leaveQueueCount
                    ? `${leaveQueueCount} request${leaveQueueCount === 1 ? "" : "s"} waiting`
                    : "Nothing waiting for review"
                }
                count={leaveQueueCount}
                tone="gold"
              />
              <ActionLink
                href="/people"
                icon={UsersRound}
                label="People directory"
                description={`${peopleAwayCount} away · ${employees.length} profiles`}
                count={peopleAwayCount}
                tone="teal"
              />
              <ActionLink
                href="/payroll"
                icon={WalletCards}
                label="Payroll review"
                description={
                  draftCount
                    ? `${draftCount} draft payslip waiting`
                    : "Current run is reconciled"
                }
                count={draftCount}
                tone="coral"
              />
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
          <Card className={cn(surfaceClass, "lg:col-span-5")}>
            <CardHeader className="border-b border-[#e4ebe7] pb-4 dark:border-white/8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#557067] dark:text-[#8eb1a4]">
                    Live team state
                  </p>
                  <h2 className="mt-1 text-xl font-semibold tracking-[-0.025em]">
                    Attendance pulse
                  </h2>
                </div>
                <div className="text-right">
                  <p className="font-mono text-2xl font-semibold tabular-nums tracking-[-0.04em]">
                    {attendancePercent}%
                  </p>
                  <p className="text-xs text-[#607068] dark:text-[#9aaba3]">
                    on duty
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-5 pt-5">
              <div>
                <div
                  className="flex h-2.5 overflow-hidden rounded-full bg-[#e8eeea] dark:bg-white/8"
                  role="img"
                  aria-label={`${presentCount} present, ${lateCount} late, ${awayCount} on leave, and ${absentCount} absent`}
                >
                  {attendances.length > 0 && (
                    <>
                      <span
                        className="bg-[#0f766e] dark:bg-[#63c7b3]"
                        style={{ width: `${(presentCount / attendances.length) * 100}%` }}
                      />
                      <span
                        className="bg-[#e3aa35]"
                        style={{ width: `${(lateCount / attendances.length) * 100}%` }}
                      />
                      <span
                        className="bg-[#9baaa3] dark:bg-[#73857c]"
                        style={{ width: `${(awayCount / attendances.length) * 100}%` }}
                      />
                      <span
                        className="bg-[#b94b3f] dark:bg-[#e98577]"
                        style={{ width: `${(absentCount / attendances.length) * 100}%` }}
                      />
                    </>
                  )}
                </div>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#607068] dark:text-[#9aaba3]">
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[#0f766e] dark:bg-[#63c7b3]" />
                    {presentCount} present
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[#e3aa35]" />
                    {lateCount} late
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[#9baaa3]" />
                    {awayCount} away
                  </span>
                </div>
              </div>

              <ul className="flex flex-wrap gap-2" aria-label="Today’s employee attendance">
                {attendances.slice(0, 5).map((record) => {
                  const employee = attendanceEmployees[record.userId];
                  const status = record.status.toLowerCase();
                  const statusTone =
                    status === "present"
                      ? "bg-[#0f766e] dark:bg-[#63c7b3]"
                      : status === "late"
                        ? "bg-[#e3aa35]"
                        : status === "on-leave"
                          ? "bg-[#9baaa3]"
                          : "bg-[#b94b3f] dark:bg-[#e98577]";

                  return (
                    <li
                      key={record.id}
                      className="flex items-center gap-2 rounded-full border border-[#dce5df] bg-[#f8faf9] py-1.5 pl-1.5 pr-3 dark:border-[#2a3933] dark:bg-white/[0.025]"
                    >
                      <span className="relative flex size-7 items-center justify-center rounded-full bg-[#e7efea] text-[10px] font-bold text-[#355149] dark:bg-[#23322c] dark:text-[#b9ccc3]">
                        {getInitials(employee?.firstName, employee?.lastName)}
                        <span
                          className={cn(
                            "absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-[#f8faf9] dark:border-[#17201d]",
                            statusTone
                          )}
                        />
                      </span>
                      <span className="max-w-20 truncate text-xs font-medium">
                        {employee?.firstName ?? `User ${record.userId}`}
                      </span>
                      <span className="sr-only">— {record.status}</span>
                    </li>
                  );
                })}
              </ul>

              <InlineLink href="/attendance">View attendance</InlineLink>
            </CardContent>
          </Card>

          <Card className={cn(surfaceClass, "lg:col-span-4")}>
            <CardHeader className="border-b border-[#e4ebe7] pb-4 dark:border-white/8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#557067] dark:text-[#8eb1a4]">
                    Your allowance
                  </p>
                  <h2 className="mt-1 text-xl font-semibold tracking-[-0.025em]">
                    Leave balances
                  </h2>
                </div>
                <span className="flex size-9 items-center justify-center rounded-full bg-[#0f766e]/10 text-[#0f766e] dark:bg-[#63c7b3]/10 dark:text-[#63c7b3]">
                  <Plane className="size-4" aria-hidden="true" />
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-5 pt-5">
              <BalanceRow
                label="Paid leave"
                remaining={balances.paid.remaining}
                total={balances.paid.total}
                accent="bg-[#0f766e] dark:bg-[#63c7b3]"
              />
              <BalanceRow
                label="Sick leave"
                remaining={balances.sick.remaining}
                total={balances.sick.total}
                accent="bg-[#0f766e]/65 dark:bg-[#63c7b3]/65"
              />
              <BalanceRow
                label="Casual leave"
                remaining={balances.casual.remaining}
                total={balances.casual.total}
                accent="bg-[#e3aa35]"
              />
              <InlineLink href="/time-off/apply">Request time off</InlineLink>
            </CardContent>
          </Card>

          <Card className={cn(surfaceClass, "lg:col-span-3")}>
            <CardHeader className="border-b border-[#e4ebe7] pb-4 dark:border-white/8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#557067] dark:text-[#8eb1a4]">
                    {selectedPeriod}
                  </p>
                  <h2 className="mt-1 text-xl font-semibold tracking-[-0.025em]">
                    Payroll
                  </h2>
                </div>
                <WalletCards
                  className="mt-1 size-5 text-[#0f766e] dark:text-[#63c7b3]"
                  aria-hidden="true"
                />
              </div>
            </CardHeader>
            <CardContent className="pt-5">
              <p className="text-xs text-[#607068] dark:text-[#9aaba3]">
                Net salary run
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums tracking-[-0.045em]">
                {currencyFormatter.format(payrollTotal)}
              </p>
              <div
                className="mt-5 grid h-2 grid-flow-col gap-1"
                role="img"
                aria-label={`${paidCount} paid, ${processedCount} processed, and ${draftCount} draft payslips`}
              >
                {payslips.map((payslip) => (
                  <span
                    key={payslip.id}
                    className={cn(
                      "rounded-full",
                      payslip.status === "paid"
                        ? "bg-[#0f766e] dark:bg-[#63c7b3]"
                        : payslip.status === "processed"
                          ? "bg-[#e3aa35]"
                          : "bg-[#b94b3f] dark:bg-[#e98577]"
                    )}
                  />
                ))}
              </div>
              <div className="mt-3 space-y-1.5 text-xs text-[#607068] dark:text-[#9aaba3]">
                {[
                  ["Paid", paidCount],
                  ["Processed", processedCount],
                  ["Draft", draftCount],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between">
                    <span>{label}</span>
                    <span className="font-mono tabular-nums">{value}</span>
                  </div>
                ))}
              </div>
              <InlineLink href="/payroll" className="mt-3">
                Open payroll
              </InlineLink>
            </CardContent>
          </Card>
        </div>

        <Card className={surfaceClass}>
          <CardHeader className="border-b border-[#e4ebe7] pb-4 dark:border-white/8 sm:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#557067] dark:text-[#8eb1a4]">
                Across Dayflow
              </p>
              <h2 className="mt-1 text-xl font-semibold tracking-[-0.025em]">
                Recent activity
              </h2>
            </div>
            <InlineLink href="/attendance">View all records</InlineLink>
          </CardHeader>
          <CardContent className="pt-2">
            {recentActivities.length > 0 ? (
              <ol className="grid divide-y divide-[#e4ebe7] dark:divide-white/8 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
                {recentActivities.slice(0, 4).map((item) => (
                  <ActivityRow key={item.id} item={item} />
                ))}
              </ol>
            ) : (
              <div className="flex min-h-32 flex-col items-center justify-center text-center">
                <UserRoundCheck
                  className="size-6 text-[#0f766e] dark:text-[#63c7b3]"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm font-semibold">Your workday is clear</p>
                <p className="mt-1 text-xs text-[#607068] dark:text-[#9aaba3]">
                  New attendance, leave, and payroll updates will appear here.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <footer className="flex flex-col gap-2 border-t border-[#dce5df] pt-4 text-xs text-[#6f7e77] dark:border-[#2a3933] dark:text-[#91a098] sm:flex-row sm:items-center sm:justify-between">
          <span className="flex items-center gap-2">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            Every workday, perfectly aligned.
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 className="size-3.5 text-[#0f766e] dark:text-[#63c7b3]" aria-hidden="true" />
            Using your current Dayflow workspace data
          </span>
        </footer>
      </div>
    </section>
  );
}

function InlineLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-10 w-fit items-center gap-1.5 rounded-md text-sm font-semibold text-[#0f766e] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e] focus-visible:ring-offset-2 dark:text-[#63c7b3] dark:focus-visible:ring-offset-[#17201d]",
        className
      )}
    >
      {children}
      <ArrowUpRight className="size-4" aria-hidden="true" />
    </Link>
  );
}
