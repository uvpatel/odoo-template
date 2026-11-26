"use client";

import React from "react";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { SiteHeader } from "@/components/site-header";
import { useAppStore } from "@/stores/use-app-store";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles, Zap, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

export default function PricingBillingPage() {
  const activeTeam = useAppStore((state) => state.activeTeam);
  const setActiveTeam = useAppStore((state) => state.setActiveTeam);

  const plans = [
    {
      name: "Starter",
      planKey: "Free",
      price: "$0",
      period: "forever",
      description: "Ideal for small agile teams getting started with HRMS basics.",
      features: [
        "Up to 15 employees",
        "Basic daily attendance logging",
        "Standard leave requests",
        "Community support",
      ],
      current: activeTeam.plan === "Free",
    },
    {
      name: "Startup Pro",
      planKey: "Startup",
      price: "$49",
      period: "per month",
      description: "Complete attendance, leave balances, and departmental structure.",
      features: [
        "Up to 100 employees",
        "Real-time attendance & geofencing",
        "Multi-tier leave approvals",
        "Payroll generation & export",
        "Priority email support",
      ],
      popular: true,
      current: activeTeam.plan === "Startup",
    },
    {
      name: "Enterprise Scale",
      planKey: "Enterprise",
      price: "$199",
      period: "per month",
      description: "Dedicated infrastructure, custom workflows, and unlimited scale.",
      features: [
        "Unlimited employees",
        "Custom role-based permissions",
        "Automated payslip disbursement",
        "Dedicated account manager",
        "99.9% uptime SLA",
      ],
      current: activeTeam.plan === "Enterprise",
    },
  ];

  const handleSelectPlan = (plan: typeof plans[0]) => {
    setActiveTeam({
      ...activeTeam,
      plan: plan.planKey,
    });
    toast.success(`Switched workspace subscription to ${plan.name} (${plan.planKey})`);
  };

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-background">
      <SiteHeader title="Plans & Pricing" />

      <DashboardContent className="flex flex-1 flex-col gap-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <Badge variant="outline" className="text-xs font-semibold uppercase tracking-wider text-primary border-primary/30">
            Subscription Plans
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Scalable HR Management for Every Team
          </h1>
          <p className="text-sm text-muted-foreground">
            Current active plan: <strong className="text-foreground">{activeTeam.plan}</strong> on workspace <strong className="text-foreground">{activeTeam.name}</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`flex flex-col justify-between relative transition-all ${
                plan.popular ? "border-primary shadow-md ring-1 ring-primary/20" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-3 py-0.5 text-xs font-medium">
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader>
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <CardDescription className="text-xs">{plan.description}</CardDescription>
                <div className="pt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold tracking-tight">{plan.price}</span>
                  <span className="text-xs text-muted-foreground">/ {plan.period}</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-2.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground pb-1">
                  What&apos;s included
                </div>
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Check className="size-3.5 text-primary shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </CardContent>

              <CardFooter className="pt-4">
                <Button
                  onClick={() => handleSelectPlan(plan)}
                  variant={plan.current ? "outline" : plan.popular ? "default" : "secondary"}
                  className="w-full text-xs"
                  disabled={plan.current}
                >
                  {plan.current ? "Current Plan" : `Select ${plan.name}`}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </DashboardContent>
    </div>
  );
}