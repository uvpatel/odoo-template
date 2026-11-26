import * as React from "react";
import { cn } from "@/lib/utils";

export interface DashboardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
}

/**
 * DashboardContent
 * Standardized, responsive content container for every dashboard page in Dayflow.
 *
 * Guarantees:
 * - Shared maximum width (--dashboard-max-width: 1440px)
 * - Fluid width on smaller screens without horizontal overflow
 * - Responsive horizontal padding:
 *   Mobile (<640px): 16px (px-4)
 *   Tablet (640-1024px): 24px (sm:px-6)
 *   Desktop (≥1024px): 32px (lg:px-8)
 *   Large Desktop (≥1280px): 40px (xl:px-10)
 * - Centered horizontal alignment (mx-auto)
 */
export function DashboardContent({
  children,
  className,
  ...props
}: DashboardContentProps) {
  return (
    <div
      className={cn(
        "w-full max-w-[var(--dashboard-max-width,1440px)] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-6 sm:py-8 lg:py-10",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default DashboardContent;
