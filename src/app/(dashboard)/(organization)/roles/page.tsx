"use client";

import React, { useEffect } from "react";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { SiteHeader } from "@/components/site-header";
import { useOrganizationStore } from "@/stores/use-organization-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Users, Lock, Key, RefreshCw } from "lucide-react";

export default function RolesPage() {
  const roles = useOrganizationStore((state) => state.roles);
  const loading = useOrganizationStore((state) => state.loading);
  const fetchRoles = useOrganizationStore((state) => state.fetchRoles);

  useEffect(() => {
    fetchRoles();
  }, [fetchRoles]);

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="Roles & Permissions" />

      <DashboardContent className="flex flex-1 flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl flex items-center gap-2">
              <ShieldCheck className="size-7 text-primary" />
              Role-Based Access Control
            </h1>
            <p className="text-sm text-muted-foreground">
              Define permissions, system authorizations, and user privilege levels.
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={fetchRoles}
            disabled={loading}
            className="gap-1.5 w-fit"
          >
            <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>

        {/* Roles List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {roles.map((role) => (
            <Card key={role.id} className="p-5 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Key className="size-4 text-primary" />
                    <CardTitle className="text-lg">{role.name}</CardTitle>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {role.userCount} Assigned
                  </Badge>
                </div>

                <CardDescription className="text-xs leading-relaxed">
                  {role.description}
                </CardDescription>

                <div className="space-y-1.5 pt-2 border-t">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Granted Permissions
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {role.permissions.map((p, i) => (
                      <Badge key={i} variant="secondary" className="text-[11px] font-mono">
                        {p}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </DashboardContent>
    </div>
  );
}