"use client";

import React from "react";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { SiteHeader } from "@/components/site-header";
import { useSettingsStore } from "@/stores/use-settings-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Users, Shield, Sliders } from "lucide-react";

export default function PeopleSettingsPage() {
  const allowHalfDayLeave = useSettingsStore((state) => state.allowHalfDayLeave);
  const probationLeaveAllowed = useSettingsStore((state) => state.probationLeaveAllowed);
  const leaveRequestAlerts = useSettingsStore((state) => state.leaveRequestAlerts);
  const setField = useSettingsStore((state) => state.setField);
  const saveSettings = useSettingsStore((state) => state.saveSettings);
  const loading = useSettingsStore((state) => state.loading);

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="People & Directory Settings" />

      <DashboardContent className="flex flex-1 flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl flex items-center gap-2">
            <Sliders className="size-7 text-primary" />
            Employee Management Preferences
          </h1>
          <p className="text-sm text-muted-foreground">
            Configure employee directory privacy, automatic probation periods, and notification preferences.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Staff Policies</CardTitle>
            <CardDescription className="text-xs">
              General onboarding and probation rules for new hires.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-semibold">Probation Leaves</Label>
                <p className="text-xs text-muted-foreground">
                  Allow team members under probation to apply for paid leaves.
                </p>
              </div>
              <Switch
                checked={probationLeaveAllowed}
                onCheckedChange={(checked) => setField("probationLeaveAllowed", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-semibold">Half Day Permission</Label>
                <p className="text-xs text-muted-foreground">
                  Allow employees to record half day absences.
                </p>
              </div>
              <Switch
                checked={allowHalfDayLeave}
                onCheckedChange={(checked) => setField("allowHalfDayLeave", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-semibold">Manager Alerts</Label>
                <p className="text-xs text-muted-foreground">
                  Notify managers when an employee requests profile modification.
                </p>
              </div>
              <Switch
                checked={leaveRequestAlerts}
                onCheckedChange={(checked) => setField("leaveRequestAlerts", checked)}
              />
            </div>

            <div className="pt-4 flex justify-end">
              <Button onClick={() => saveSettings()} disabled={loading}>
                {loading ? "Saving..." : "Save Preferences"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </DashboardContent>
    </div>
  );
}