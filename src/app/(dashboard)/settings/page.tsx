"use client";

import React from "react";
import {
  Building2,
  Clock,
  CalendarDays,
  Bell,
  Save,
  DollarSign,
  Briefcase,
  Sliders,
} from "lucide-react";
import Link from "next/link";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { SiteHeader } from "@/components/site-header";
import { useSettingsStore } from "@/stores/use-settings-store";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export default function SettingsPage() {
  const companyName = useSettingsStore((state) => state.companyName);
  const companyEmail = useSettingsStore((state) => state.companyEmail);
  const timezone = useSettingsStore((state) => state.timezone);
  const currency = useSettingsStore((state) => state.currency);
  const officeStartTime = useSettingsStore((state) => state.officeStartTime);
  const officeEndTime = useSettingsStore((state) => state.officeEndTime);
  const gracePeriodMinutes = useSettingsStore((state) => state.gracePeriodMinutes);
  const halfDayHours = useSettingsStore((state) => state.halfDayHours);
  const autoCheckOut = useSettingsStore((state) => state.autoCheckOut);
  const geofencing = useSettingsStore((state) => state.geofencing);
  const annualLeaveQuota = useSettingsStore((state) => state.annualLeaveQuota);
  const sickLeaveQuota = useSettingsStore((state) => state.sickLeaveQuota);
  const casualLeaveQuota = useSettingsStore((state) => state.casualLeaveQuota);
  const maxConsecutiveDays = useSettingsStore((state) => state.maxConsecutiveDays);
  const allowHalfDayLeave = useSettingsStore((state) => state.allowHalfDayLeave);
  const probationLeaveAllowed = useSettingsStore((state) => state.probationLeaveAllowed);
  const dailyAttendanceDigest = useSettingsStore((state) => state.dailyAttendanceDigest);
  const leaveRequestAlerts = useSettingsStore((state) => state.leaveRequestAlerts);
  const latePunchAlerts = useSettingsStore((state) => state.latePunchAlerts);
  const payrollReminders = useSettingsStore((state) => state.payrollReminders);
  const loading = useSettingsStore((state) => state.loading);

  const setField = useSettingsStore((state) => state.setField);
  const saveSettings = useSettingsStore((state) => state.saveSettings);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveSettings();
  };

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="Settings & Organization" />

      <DashboardContent className="flex flex-1 flex-col gap-6">
        {/* Page Header */}
        <div className="flex flex-col gap-4 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
              <Link href="/dashboard" className="hover:text-foreground transition-colors">
                Dashboard 
              </Link>
              <span>/</span>
              <span className="text-foreground font-medium">Settings</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl flex items-center gap-2">
              <Sliders className="size-7 text-primary" />
              HRMS Organization Settings
            </h1>
            <p className="text-sm text-muted-foreground">
              Configure company policies, shift timings, leave quotas, and system automation.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/settings/billing">
              <Button variant="outline" size="sm" className="gap-1.5">
                <DollarSign className="size-4" />
                Billing & Plans
              </Button>
            </Link>
          </div>
        </div>

        {/* Settings Form with Tabs */}
        <form onSubmit={handleSaveSettings}>
          <Tabs defaultValue="org" className="w-full space-y-6">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 max-w-2xl">
              <TabsTrigger value="org" className="gap-2">
                <Building2 className="size-4 text-primary" />
                <span className="hidden sm:inline">Organization</span> Profile
              </TabsTrigger>
              <TabsTrigger value="attendance" className="gap-2">
                <Clock className="size-4 text-emerald-600" />
                Attendance & Shifts
              </TabsTrigger>
              <TabsTrigger value="leaves" className="gap-2">
                <CalendarDays className="size-4 text-amber-500" />
                Leave Policies
              </TabsTrigger>
              <TabsTrigger value="notifications" className="gap-2">
                <Bell className="size-4 text-indigo-500" />
                Notifications
              </TabsTrigger>
            </TabsList>

            {/* TAB 1: ORGANIZATION PROFILE */}
            <TabsContent value="org" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Building2 className="size-5 text-primary" />
                    Company Information
                  </CardTitle>
                  <CardDescription>
                    Legal entity details, primary contact addresses, and corporate branding.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Legal Company Name *</Label>
                      <Input
                        id="companyName"
                        value={companyName}
                        onChange={(e) => setField("companyName", e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="companyEmail">Primary HR Email *</Label>
                      <Input
                        id="companyEmail"
                        type="email"
                        value={companyEmail}
                        onChange={(e) => setField("companyEmail", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="timezone">Timezone</Label>
                      <Select
                        value={timezone}
                        onValueChange={(val) => {
                          if (val) setField("timezone", val);
                        }}
                      >
                        <SelectTrigger id="timezone">
                          <SelectValue placeholder="Select Timezone" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Asia/Kolkata">India (IST - UTC+5:30)</SelectItem>
                          <SelectItem value="America/Los_Angeles">Pacific Time (US - UTC-8)</SelectItem>
                          <SelectItem value="America/New_York">Eastern Time (US - UTC-5)</SelectItem>
                          <SelectItem value="Europe/London">London (GMT - UTC+0)</SelectItem>
                          <SelectItem value="Asia/Tokyo">Tokyo (JST - UTC+9)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="currency">Base Currency</Label>
                      <Select
                        value={currency}
                        onValueChange={(val) => {
                          if (val) setField("currency", val);
                        }}
                      >
                        <SelectTrigger id="currency">
                          <SelectValue placeholder="Select Currency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="INR (₹)">INR - Indian Rupee (₹)</SelectItem>
                          <SelectItem value="USD ($)">USD - US Dollar ($)</SelectItem>
                          <SelectItem value="EUR (€)">EUR - Euro (€)</SelectItem>
                          <SelectItem value="GBP (£)">GBP - British Pound (£)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* TAB 2: ATTENDANCE & SHIFTS */}
            <TabsContent value="attendance" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Clock className="size-5 text-emerald-600" />
                    Standard Working Hours
                  </CardTitle>
                  <CardDescription>
                    Define regular shift start/end timestamps and grace minutes.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="shiftStart">Office Start Time</Label>
                      <Input
                        id="shiftStart"
                        type="time"
                        value={officeStartTime}
                        onChange={(e) => setField("officeStartTime", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="shiftEnd">Office End Time</Label>
                      <Input
                        id="shiftEnd"
                        type="time"
                        value={officeEndTime}
                        onChange={(e) => setField("officeEndTime", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="grace">Late Grace Period (Mins)</Label>
                      <Input
                        id="grace"
                        type="number"
                        value={gracePeriodMinutes}
                        onChange={(e) => setField("gracePeriodMinutes", Number(e.target.value))}
                      />
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-semibold">Auto Clock-Out</Label>
                        <p className="text-xs text-muted-foreground">
                          Automatically clock out unclosed shifts at midnight.
                        </p>
                      </div>
                      <Switch
                        checked={autoCheckOut}
                        onCheckedChange={(checked) => setField("autoCheckOut", checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-semibold">Geofencing & IP Validation</Label>
                        <p className="text-xs text-muted-foreground">
                          Restrict attendance punches to authorized office networks.
                        </p>
                      </div>
                      <Switch
                        checked={geofencing}
                        onCheckedChange={(checked) => setField("geofencing", checked)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* TAB 3: LEAVE POLICIES */}
            <TabsContent value="leaves" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CalendarDays className="size-5 text-amber-500" />
                    Annual Leave Allowances
                  </CardTitle>
                  <CardDescription>
                    Configure default yearly quota caps for all employees.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="paidQuota">Paid Annual Leave (Days)</Label>
                      <Input
                        id="paidQuota"
                        type="number"
                        value={annualLeaveQuota}
                        onChange={(e) => setField("annualLeaveQuota", Number(e.target.value))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="sickQuota">Sick Leave (Days)</Label>
                      <Input
                        id="sickQuota"
                        type="number"
                        value={sickLeaveQuota}
                        onChange={(e) => setField("sickLeaveQuota", Number(e.target.value))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="casualQuota">Casual Leave (Days)</Label>
                      <Input
                        id="casualQuota"
                        type="number"
                        value={casualLeaveQuota}
                        onChange={(e) => setField("casualLeaveQuota", Number(e.target.value))}
                      />
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-semibold">Allow Half-Day Leaves</Label>
                        <p className="text-xs text-muted-foreground">
                          Permit employees to take morning or afternoon half-day leaves.
                        </p>
                      </div>
                      <Switch
                        checked={allowHalfDayLeave}
                        onCheckedChange={(checked) => setField("allowHalfDayLeave", checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-semibold">Leaves in Probation</Label>
                        <p className="text-xs text-muted-foreground">
                          Allow employees in probation period to apply for paid time off.
                        </p>
                      </div>
                      <Switch
                        checked={probationLeaveAllowed}
                        onCheckedChange={(checked) => setField("probationLeaveAllowed", checked)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* TAB 4: NOTIFICATIONS */}
            <TabsContent value="notifications" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Bell className="size-5 text-indigo-500" />
                    Automated Notifications & Reminders
                  </CardTitle>
                  <CardDescription>
                    Manage system triggers, email digests, and approval alerts.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-semibold">Daily Attendance Digest</Label>
                      <p className="text-xs text-muted-foreground">
                        Send daily shift summaries to managers at 18:30 PM.
                      </p>
                    </div>
                    <Switch
                      checked={dailyAttendanceDigest}
                      onCheckedChange={(checked) => setField("dailyAttendanceDigest", checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-semibold">Leave Request Alerts</Label>
                      <p className="text-xs text-muted-foreground">
                        Notify managers immediately when an employee applies for time off.
                      </p>
                    </div>
                    <Switch
                      checked={leaveRequestAlerts}
                      onCheckedChange={(checked) => setField("leaveRequestAlerts", checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-semibold">Late Punch Alerts</Label>
                      <p className="text-xs text-muted-foreground">
                        Alert department leads when punches exceed grace thresholds.
                      </p>
                    </div>
                    <Switch
                      checked={latePunchAlerts}
                      onCheckedChange={(checked) => setField("latePunchAlerts", checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-semibold">Payroll Reminders</Label>
                      <p className="text-xs text-muted-foreground">
                        Send monthly payslip approval reminders 3 days before cutoff.
                      </p>
                    </div>
                    <Switch
                      checked={payrollReminders}
                      onCheckedChange={(checked) => setField("payrollReminders", checked)}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <div className="flex justify-end pt-4">
              <Button type="submit" size="lg" disabled={loading} className="gap-2">
                <Save className="size-4" />
                {loading ? "Saving..." : "Save Settings"}
              </Button>
            </div>
          </Tabs>
        </form>
      </DashboardContent>
    </div>
  );
}