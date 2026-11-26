"use client";

import React, { useEffect } from "react";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { SiteHeader } from "@/components/site-header";
import { useOrganizationStore, Holiday } from "@/stores/use-organization-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, RefreshCw, Sparkles, Building2, PartyPopper } from "lucide-react";

export default function HolidayPage() {
  const holidays = useOrganizationStore((state) => state.holidays);
  const loading = useOrganizationStore((state) => state.loading);
  const fetchHolidays = useOrganizationStore((state) => state.fetchHolidays);

  useEffect(() => {
    fetchHolidays();
  }, [fetchHolidays]);

  const getHolidayBadge = (type: string) => {
    switch (type) {
      case "national":
        return <Badge className="bg-primary text-primary-foreground text-xs">National Holiday</Badge>;
      case "public":
        return <Badge variant="secondary" className="text-xs">Public Holiday</Badge>;
      default:
        return <Badge variant="outline" className="text-xs">Optional Holiday</Badge>;
    }
  };

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="Holiday Calendar" />

      <DashboardContent className="flex flex-1 flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl flex items-center gap-2">
              <PartyPopper className="size-7 text-primary" />
              Company Holidays & Observances
            </h1>
            <p className="text-sm text-muted-foreground">
              Official company public holidays, national breaks, and regional observances for 2026.
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={fetchHolidays}
            disabled={loading}
            className="gap-1.5 w-fit"
          >
            <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>

        {/* Holiday Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {holidays.map((holiday) => {
            const dateObj = new Date(holiday.date);
            const formattedDate = dateObj.toLocaleDateString(undefined, {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            });

            return (
              <Card key={holiday.id} className="p-5 flex flex-col justify-between hover:shadow-md transition-shadow">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-lg">{holiday.name}</CardTitle>
                    {getHolidayBadge(holiday.type)}
                  </div>
                  <CardDescription className="text-xs flex items-center gap-1.5 text-primary font-medium">
                    <Calendar className="size-3.5" />
                    {formattedDate}
                  </CardDescription>
                  <p className="text-xs text-muted-foreground pt-1">
                    {holiday.description || "Official day off for all global office branches."}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </DashboardContent>
    </div>
  );
}