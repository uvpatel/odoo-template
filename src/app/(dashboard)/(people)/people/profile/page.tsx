"use client";

import React, { useState } from "react";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { SiteHeader } from "@/components/site-header";
import { useAuthStore, computeInitials } from "@/stores/use-auth-store";
import { useAttendanceStore } from "@/stores/use-attendance-store";
import { useLeaveStore } from "@/stores/use-leave-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { User, Mail, Shield, Building2, Calendar, Clock, CheckCircle2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function UserProfilePage() {
  const user = useAuthStore((state) => state.user);
  const getInitials = useAuthStore((state) => state.getInitials);
  const setUser = useAuthStore((state) => state.setUser);
  const isCheckedIn = useAttendanceStore((state) => state.isCheckedIn);
  const balances = useLeaveStore((state) => state.balances);

  const { data, isPending } = authClient.useSession();
  const sessionUser = data?.user;
  const sessionRole = (sessionUser as { role?: string } | undefined)?.role;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  React.useEffect(() => {
    if (sessionUser) {
      setName(sessionUser.name || "");
      setEmail(sessionUser.email || "");
      setRole(sessionRole || "");
    }
  }, [sessionUser, sessionRole]);
  
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      setUser({
        ...user,
        name,
        email,
        role,
      });
      await new Promise((resolve) => setTimeout(resolve, 400));
      toast.success("Profile details updated successfully!");
    } catch {
      toast.error("Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="User Profile" />

      <DashboardContent className="flex flex-1 flex-col gap-6">
        {/* Profile Card */}
        <Card>
          <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pb-6">
            <Avatar className="size-20 border-2 border-primary/20">
              {sessionUser?.image ? (
                <AvatarImage src={sessionUser.image} alt={name || "Profile"} />
              ) : null}
              <AvatarFallback className="text-xl font-bold bg-primary/10 text-primary">
                {computeInitials(name || sessionUser?.name, email || sessionUser?.email)}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <CardTitle className="text-2xl">
                  {isPending ? "Loading…" : name || sessionUser?.name || "Account"}
                </CardTitle>
                <Badge variant={isCheckedIn ? "default" : "secondary"}>
                  {isCheckedIn ? "Online / Clocked In" : "Off Duty"}
                </Badge>
              </div>
              <CardDescription className="flex items-center gap-2">
                <Mail className="size-3.5" />
                {isPending ? "Loading…" : email || sessionUser?.email || ""}
              </CardDescription>
              {role ? (
                <p className="text-xs text-muted-foreground font-medium flex items-center gap-1.5 mt-1">
                  <Shield className="size-3.5 text-primary" />
                  {role}
                </p>
              ) : null}
            </div>
          </CardHeader>

          <CardContent className="border-t pt-6">
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Department Role</Label>
                  <Input
                    id="role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Input id="timezone" defaultValue="Asia/Kolkata (GMT+5:30)" disabled />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <Button type="submit" disabled={isSaving}>
                  {isSaving ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Leave Balances Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>Paid Leave</span>
                <Calendar className="size-4 text-primary" />
              </CardDescription>
              <CardTitle className="text-2xl font-bold">{balances.paid.remaining} Days</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              {balances.paid.used} used of {balances.paid.total} total
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>Sick Leave</span>
                <Clock className="size-4 text-emerald-500" />
              </CardDescription>
              <CardTitle className="text-2xl font-bold">{balances.sick.remaining} Days</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              {balances.sick.used} used of {balances.sick.total} total
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center justify-between">
                <span>Casual Leave</span>
                <CheckCircle2 className="size-4 text-amber-500" />
              </CardDescription>
              <CardTitle className="text-2xl font-bold">{balances.casual.remaining} Days</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              {balances.casual.used} used of {balances.casual.total} total
            </CardContent>
          </Card>
        </div>
      </DashboardContent>
    </div>
  );
}
