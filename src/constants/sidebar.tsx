import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  Building2,
  CalendarDays,
  CircleDollarSign,
  Clock3,
  FileCheck2,
  LayoutDashboard,
  Settings2,
  Shield,
  UserRound,
  UsersRound,
} from "lucide-react";

export type DayflowRole = "employee" | "manager" | "hr" | "admin";

export type SidebarChildItem = {
  title: string;
  url: string;
  roles?: DayflowRole[];
  matchUrls?: string[]; // Additional URLs that activate this child
};

export type SidebarItem = {
  title: string;
  url: string;
  icon: LucideIcon;
  roles?: DayflowRole[];
  matchUrls?: string[]; // Additional URLs that activate this item/parent
  items?: SidebarChildItem[];
};

export type SidebarSection = {
  label: string;
  items: SidebarItem[];
};

export const sidebarSections: SidebarSection[] = [
  {
    label: "Today",
    items: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "My workday",
    items: [
      {
        title: "Attendance",
        url: "/attendance",
        icon: Clock3,
        items: [
          {
            title: "Attendance log",
            url: "/attendance",
          },
          {
            title: "Daily view",
            url: "/attendance/daily",
          },
          {
            title: "Weekly timesheet",
            url: "/attendance/weekly",
          },
          {
            title: "Regularization",
            url: "/attendance/regularization",
            matchUrls: ["/attendance/regulize"],
          },
        ],
      },
      {
        title: "Time off",
        url: "/time-off",
        icon: CalendarDays,
        items: [
          {
            title: "My requests",
            url: "/time-off",
          },
          {
            title: "Request time off",
            url: "/time-off/apply",
          },
          {
            title: "Leave balances",
            url: "/time-off/balance",
          },
        ],
      },
      {
        title: "My profile",
        url: "/people/profile",
        icon: UserRound,
      },
    ],
  },
  {
    label: "Team & Operations",
    items: [
      {
        title: "People",
        url: "/people",
        icon: UsersRound,
        items: [
          {
            title: "Employee directory",
            url: "/people",
          },
          {
            title: "Onboarding",
            url: "/people/onboarding",
          },
          {
            title: "People billing",
            url: "/people/billing",
          },
          {
            title: "Directory settings",
            url: "/people/settings",
          },
        ],
      },
      {
        title: "Approvals",
        url: "/approvals/leave",
        icon: FileCheck2,
        matchUrls: ["/approvels/leave"],
        items: [
          {
            title: "Leave approvals",
            url: "/approvals/leave",
            matchUrls: ["/approvels/leave"],
          },
        ],
      },
      {
        title: "Organization",
        url: "/organization",
        icon: Building2,
        items: [
          {
            title: "Teams & structure",
            url: "/organization",
          },
          {
            title: "Departments",
            url: "/organization/departments",
          },
          {
            title: "Roles & permissions",
            url: "/roles",
          },
          {
            title: "Holiday calendar",
            url: "/holidays",
          },
        ],
      },
    ],
  },
  {
    label: "Finance & System",
    items: [
      {
        title: "Payroll",
        url: "/payroll",
        icon: CircleDollarSign,
        items: [
          {
            title: "Payslips registry",
            url: "/payroll",
          },
          {
            title: "Salary structures",
            url: "/payroll/structured",
            matchUrls: ["/structured"],
          },
        ],
      },
      {
        title: "Settings",
        url: "/settings",
        icon: Settings2,
        items: [
          {
            title: "Policies & General",
            url: "/settings",
          },
          {
            title: "Team settings",
            url: "/settings/team",
          },
          {
            title: "Billing & plans",
            url: "/settings/billing",
          },
        ],
      },
      {
        title: "Access Portals",
        url: "/admin",
        icon: Shield,
        items: [
          {
            title: "Admin console",
            url: "/admin",
          },
          {
            title: "Manager portal",
            url: "/manager",
          },
          {
            title: "HR operations",
            url: "/hr",
          },
          {
            title: "Employee self-service",
            url: "/employee",
          },
        ],
      },
    ],
  },
];

export const dayflowWorkspace = {
  name: "Dayflowflow",
  subtitle: "People operations",
  icon: BadgeCheck,
};

export const data = {
  user: {
    name: "Alex Morgan",
    email: "alex@dayflowflow.com",
    avatar: "",
  },
};
