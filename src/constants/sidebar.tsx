import React from "react"
import {
  Building2,
  Clock,
  Calendar,
  Users,
  CreditCard,
  Settings2,
  CheckSquare,
  LayoutDashboard,
  CalendarCheck2,
  Shield,
  Layers,
  Sparkles,
  Plane,
} from "lucide-react"
import { ModeToggle } from "@/components/modetoggle"

export const data = {
  teams: [
    {
      name: "Dayflow Inc",
      logo: <Building2 className="size-4" />,
      plan: "Enterprise",
    },
    {
      name: "Dayflow Corp.",
      logo: <Layers className="size-4" />,
      plan: "Startup",
    },
    {
      name: "Dayflow Lite",
      logo: <Sparkles className="size-4" />,
      plan: "Free",
    },
    {
      name: "Theme",
      logo: <ModeToggle />,
      plan: "",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: <LayoutDashboard className="size-4" />,
      isActive: true,
      items: [
        {
          title: "Overview",
          url: "/dashboard",
        },
      ],
    },
    {
      title: "Attendance",
      url: "/attendance",
      icon: <Clock className="size-4" />,
      items: [
        {
          title: "Attendance Logs",
          url: "/attendance",
        },
        {
          title: "Daily Attendance",
          url: "/attendance/daily",
        },
        {
          title: "Weekly Timesheet",
          url: "/attendance/weekly",
        },
        {
          title: "Regularization",
          url: "/attendance/regulize",
        },
      ],
    },
    {
      title: "Time Off",
      url: "/time-off",
      icon: <Plane className="size-4" />,
      items: [
        {
          title: "Leave History",
          url: "/time-off",
        },
        {
          title: "Apply for Leave",
          url: "/time-off/apply",
        },
        {
          title: "Leave Balances",
          url: "/time-off/balance",
        },
      ],
    },
    {
      title: "Approvals",
      url: "/approvels/leave",
      icon: <CheckSquare className="size-4" />,
      items: [
        {
          title: "Leave Approvals",
          url: "/approvels/leave",
        },
      ],
    },
    {
      title: "People",
      url: "/people",
      icon: <Users className="size-4" />,
      items: [
        {
          title: "Employee Directory",
          url: "/people",
        },
        {
          title: "Onboarding",
          url: "/people/onboarding",
        },
        {
          title: "My Profile",
          url: "/people/profile",
        },
        {
          title: "Directory Settings",
          url: "/people/settings",
        },
      ],
    },
    {
      title: "Organization",
      url: "/organization",
      icon: <Building2 className="size-4" />,
      items: [
        {
          title: "Teams & Units",
          url: "/organization",
        },
        {
          title: "Departments",
          url: "/organization/departments",
        },
        {
          title: "Roles & Permissions",
          url: "/roles",
        },
        {
          title: "Holiday Calendar",
          url: "/holidays",
        },
      ],
    },
    {
      title: "Payroll",
      url: "/payroll",
      icon: <CreditCard className="size-4" />,
      items: [
        {
          title: "Payslip Registry",
          url: "/payroll",
        },
        {
          title: "Salary Structures",
          url: "/payroll/structured",
        },
      ],
    },
    {
      title: "Settings",
      url: "/settings",
      icon: <Settings2 className="size-4" />,
      items: [
        {
          title: "Organization Policies",
          url: "/settings",
        },
        {
          title: "Billing & Plans",
          url: "/settings/billing",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Holiday Calendar",
      url: "/holidays",
      icon: <CalendarCheck2 className="size-4" />,
    },
    {
      name: "Role Access Control",
      url: "/roles",
      icon: <Shield className="size-4" />,
    },
    {
      name: "Subscription & Plans",
      url: "/settings/billing",
      icon: <CreditCard className="size-4" />,
    },
  ],
}
