import * as React from "react";
import { SiteHeader } from "@/components/site-header";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { cn } from "@/lib/utils";

export interface DashboardPageLayoutProps {
  /** Page title shown in mobile top bar and main header */
  title: string;
  /** Short description below the page title */
  description?: string;
  /** Optional eyebrow label above the page title */
  eyebrow?: string;
  /** Optional breadcrumb node rendered above the title */
  breadcrumbs?: React.ReactNode;
  /** Optional primary/secondary action controls aligned right on desktop */
  actions?: React.ReactNode;
  /** Main page content */
  children: React.ReactNode;
  /** Optional secondary content below main sections */
  secondaryContent?: React.ReactNode;
  /** Optional extra classes on the inner container */
  className?: string;
}

export function DashboardPageLayout({
  title,
  description,
  eyebrow,
  breadcrumbs,
  actions,
  children,
  secondaryContent,
  className,
}: DashboardPageLayoutProps) {
  return (
    <div className="flex flex-1 flex-col min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <SiteHeader title={title} />

      <DashboardContent className={cn("flex flex-1 flex-col gap-8", className)}>
        <header className="flex flex-col gap-4 border-b border-[var(--rule)] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5 min-w-0">
            {breadcrumbs ? <div className="mb-1">{breadcrumbs}</div> : null}
            {eyebrow ? (
              <span className="block type-eyebrow text-[var(--accent)]">
                {eyebrow}
              </span>
            ) : null}
            <h1 className="type-page-title text-[var(--ink)]">{title}</h1>
            {description ? (
              <p className="type-secondary text-[var(--muted)] max-w-2xl">
                {description}
              </p>
            ) : null}
          </div>

          {actions ? (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {actions}
            </div>
          ) : null}
        </header>

        <div className="flex flex-1 flex-col gap-8">{children}</div>

        {secondaryContent ? (
          <aside className="border-t border-[var(--rule)] pt-8">
            {secondaryContent}
          </aside>
        ) : null}
      </DashboardContent>
    </div>
  );
}

export default DashboardPageLayout;
