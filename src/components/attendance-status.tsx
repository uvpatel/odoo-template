import * as React from "react";
import {
  IconCalendarCheck,
  IconCalendarOff,
  IconCircleCheck,
  IconCircleX,
  IconClock,
  IconClockHour4,
  IconHome,
  type IconProps,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";

type StatusConfig = {
  label: string;
  icon: React.ComponentType<IconProps>;
  iconClassName: string;
};

const STATUS_MAP: Record<string, StatusConfig> = {
  present: {
    label: "Present",
    icon: IconCircleCheck,
    iconClassName: "text-[var(--ok-text)]",
  },
  late: {
    label: "Late",
    icon: IconClock,
    iconClassName: "text-[var(--warn-text)]",
  },
  "late arrival": {
    label: "Late",
    icon: IconClock,
    iconClassName: "text-[var(--warn-text)]",
  },
  "on-leave": {
    label: "On leave",
    icon: IconCalendarOff,
    iconClassName: "text-[var(--away-text)]",
  },
  "on leave": {
    label: "On leave",
    icon: IconCalendarOff,
    iconClassName: "text-[var(--away-text)]",
  },
  away: {
    label: "On leave",
    icon: IconCalendarOff,
    iconClassName: "text-[var(--away-text)]",
  },
  absent: {
    label: "Absent",
    icon: IconCircleX,
    iconClassName: "text-[var(--accent)]",
  },
  "half-day": {
    label: "Half day",
    icon: IconClockHour4,
    iconClassName: "text-[var(--muted)]",
  },
  "half day": {
    label: "Half day",
    icon: IconClockHour4,
    iconClassName: "text-[var(--muted)]",
  },
  holiday: {
    label: "Holiday",
    icon: IconCalendarCheck,
    iconClassName: "text-[var(--accent)]",
  },
  "work-from-home": {
    label: "Work from home",
    icon: IconHome,
    iconClassName: "text-[var(--muted)]",
  },
  "work from home": {
    label: "Work from home",
    icon: IconHome,
    iconClassName: "text-[var(--muted)]",
  },
  wfh: {
    label: "Work from home",
    icon: IconHome,
    iconClassName: "text-[var(--muted)]",
  },
  remote: {
    label: "Work from home",
    icon: IconHome,
    iconClassName: "text-[var(--muted)]",
  },
};

function normalizeStatusKey(status?: string | null): string {
  if (!status) return "";
  return status.trim().toLowerCase().replace(/_/g, "-");
}

function formatFallbackLabel(status?: string | null): string {
  if (!status || !status.trim()) return "Unknown";
  const cleaned = status.trim().replace(/[-_]+/g, " ");
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase();
}

export interface AttendanceStatusProps {
  status?: string | null;
  className?: string;
}

export function AttendanceStatus({ status, className }: AttendanceStatusProps) {
  const key = normalizeStatusKey(status);
  const config = STATUS_MAP[key] ?? STATUS_MAP[key.replace(/-/g, " ")];

  const Icon = config ? config.icon : IconClock;
  const iconClassName = config ? config.iconClassName : "text-[var(--muted)]";
  const label = config ? config.label : formatFallbackLabel(status);

  return (
    <span
      className={cn(
        "inline-flex min-w-[120px] items-center gap-2 whitespace-nowrap text-sm font-medium text-[var(--ink)]",
        className
      )}
    >
      <Icon
        className={cn("size-4 shrink-0", iconClassName)}
        stroke={1.75}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}

export default AttendanceStatus;
