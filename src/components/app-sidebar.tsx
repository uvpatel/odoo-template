"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  sidebarSections,
  dayflowWorkspace,
  type DayflowRole,
  type SidebarItem,
  type SidebarChildItem,
} from "@/constants/sidebar";
import { useAuthStore } from "@/stores/use-auth-store";

function getInitials(name?: string) {
  if (!name) return "AM";
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return parts[0].slice(0, 2).toUpperCase();
}

/**
 * Checks if the current pathname matches a route or any of its aliases/children
 */
function isRouteActive(
  pathname: string,
  targetUrl: string,
  matchUrls?: string[]
): boolean {
  if (!pathname || !targetUrl) return false;

  // Exact match
  if (pathname === targetUrl) return true;

  // Root or dashboard exact match
  if (targetUrl === "/" || targetUrl === "/dashboard") {
    return pathname === targetUrl;
  }

  // Alias matches
  if (matchUrls && matchUrls.some((m) => pathname === m || pathname.startsWith(`${m}/`))) {
    return true;
  }

  // Prefix match (ensure path boundaries like /people vs /people/profile)
  if (pathname.startsWith(`${targetUrl}/`)) {
    return true;
  }

  return false;
}

/**
 * Check if any child item matches the current pathname
 */
function isChildActive(pathname: string, child: SidebarChildItem): boolean {
  return isRouteActive(pathname, child.url, child.matchUrls);
}

/**
 * Check if the parent item itself or any of its child items matches the pathname
 */
function isParentActive(pathname: string, item: SidebarItem): boolean {
  if (isRouteActive(pathname, item.url, item.matchUrls)) return true;
  if (item.items && item.items.some((child) => isChildActive(pathname, child))) {
    return true;
  }
  return false;
}

export function AppSidebar({
  role = "employee",
  ...props
}: React.ComponentProps<typeof Sidebar> & { role?: DayflowRole }) {
  const pathname = usePathname();
  const user = useAuthStore((state) => state.user);
  const { setOpenMobile } = useSidebar();

  const displayName = user?.name || "Alex Morgan";
  const displayRole = user?.role || "Admin / HR Specialist";
  const initials = getInitials(displayName);

  // Track expanded parent items by title/url
  const [openGroups, setOpenGroups] = React.useState<Record<string, boolean>>({});

  // Auto-expand any group whose children match the current route
  React.useEffect(() => {
    if (!pathname) return;

    setOpenGroups((prev) => {
      const next = { ...prev };
      for (const section of sidebarSections) {
        for (const item of section.items) {
          if (item.items && item.items.length > 0) {
            // If parent or any child is active, automatically expand this group
            if (isParentActive(pathname, item)) {
              next[item.title] = true;
            }
          }
        }
      }
      return next;
    });
  }, [pathname]);

  const toggleGroup = (title: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setOpenGroups((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <Sidebar
      className="border-r border-[var(--rule)] bg-[var(--bg)] text-[var(--ink)]"
      {...props}
    >
      {/* 7.1 Sidebar Header: Wordmark "Dayflowflow" in Newsreader 26px / 600, with "People operations" below */}
      <SidebarHeader className="h-20 justify-center px-6 border-b border-[var(--rule)]">
        <Link
          href="/dashboard"
          onClick={() => setOpenMobile(false)}
          className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg p-1"
        >
          <span className="font-display block text-[26px] font-semibold leading-none tracking-[-0.02em] text-[var(--ink)]">
            {dayflowWorkspace.name}
          </span>
          <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            {dayflowWorkspace.subtitle}
          </span>
        </Link>
      </SidebarHeader>

      {/* Nav Groups */}
      <SidebarContent className="px-3 py-6 space-y-6 overflow-y-auto">
        {sidebarSections.map((section) => (
          <div key={section.label} className="space-y-1">
            <h3 className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              {section.label}
            </h3>
            <nav aria-label={section.label} className="space-y-0.5">
              {section.items.map((item) => {
                const hasChildren = Boolean(item.items && item.items.length > 0);
                const parentActive = isParentActive(pathname, item);
                const exactParentActive = pathname === item.url;
                const isExpanded = openGroups[item.title] ?? parentActive;
                const Icon = item.icon;

                if (!hasChildren) {
                  // Single level item (e.g. Dashboard, My profile)
                  const isActive = isRouteActive(pathname, item.url, item.matchUrls);
                  return (
                    <Link
                      key={item.title}
                      href={item.url}
                      onClick={() => setOpenMobile(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex h-11 items-center justify-between rounded-lg px-3 text-[14px] font-medium transition-colors duration-120 ease-out",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2",
                        isActive
                          ? "bg-[var(--surface-tint)] font-semibold text-[var(--ink)]"
                          : "text-[var(--ink)] hover:bg-[var(--surface-hover)]"
                      )}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          className={cn(
                            "size-5 shrink-0 transition-colors",
                            isActive
                              ? "text-[var(--accent)]"
                              : "text-[var(--muted)] group-hover:text-[var(--ink)]"
                          )}
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        <span className="truncate">{item.title}</span>
                      </div>
                    </Link>
                  );
                }

                // Hierarchical parent item with expandable children
                return (
                  <div key={item.title} className="space-y-0.5">
                    <div
                      className={cn(
                        "group flex h-11 items-center justify-between rounded-lg px-3 text-[14px] font-medium transition-colors duration-120 ease-out",
                        "focus-within:ring-2 focus-within:ring-[var(--accent)]",
                        parentActive
                          ? "bg-[var(--surface-tint)] font-semibold text-[var(--ink)]"
                          : "text-[var(--ink)] hover:bg-[var(--surface-hover)]"
                      )}
                    >
                      <Link
                        href={item.url}
                        onClick={() => setOpenMobile(false)}
                        aria-current={exactParentActive ? "page" : undefined}
                        className="flex flex-1 items-center gap-3 min-w-0 focus-visible:outline-none"
                      >
                        <Icon
                          className={cn(
                            "size-5 shrink-0 transition-colors",
                            parentActive
                              ? "text-[var(--accent)]"
                              : "text-[var(--muted)] group-hover:text-[var(--ink)]"
                          )}
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        <span className="truncate">{item.title}</span>
                      </Link>

                      {/* Expand / Collapse toggle button */}
                      <button
                        type="button"
                        onClick={(e) => toggleGroup(item.title, e)}
                        aria-expanded={isExpanded}
                        aria-label={`Toggle ${item.title} sub-pages`}
                        className="flex size-7 items-center justify-center rounded-md text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-transform duration-150"
                      >
                        <ChevronRight
                          className={cn(
                            "size-4 shrink-0 transition-transform duration-200",
                            isExpanded && "rotate-90",
                            parentActive ? "text-[var(--accent)]" : "text-[var(--muted)]"
                          )}
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {/* Indented nested child navigation items */}
                    {isExpanded && item.items && (
                      <div
                        role="region"
                        aria-label={`${item.title} sub-navigation`}
                        className="pl-6 pr-1 py-1 space-y-0.5 border-l border-[var(--rule)] ml-5"
                      >
                        {item.items.map((child) => {
                          const childIsActive = isChildActive(pathname, child);

                          return (
                            <Link
                              key={child.title}
                              href={child.url}
                              onClick={() => setOpenMobile(false)}
                              aria-current={childIsActive ? "page" : undefined}
                              className={cn(
                                "flex min-h-[36px] items-center rounded-md px-3 py-1.5 text-[13px] transition-colors duration-120 ease-out",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                                childIsActive
                                  ? "bg-[var(--surface-hover)] font-semibold text-[var(--accent)]"
                                  : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-hover)]"
                              )}
                            >
                              <span className="truncate">{child.title}</span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>
        ))}
      </SidebarContent>

      {/* 7.1 Sidebar Footer: hairline above, then avatar (40px), name (14px/600), role (12px/muted) */}
      <SidebarFooter className="border-t border-[var(--rule)] p-4">
        <Link
          href="/people/profile"
          onClick={() => setOpenMobile(false)}
          className="group flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <span
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--avatar-line)] bg-[var(--surface-tint)] font-display text-sm font-semibold text-[var(--ink)]"
            aria-hidden="true"
          >
            {initials}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[14px] font-semibold leading-tight text-[var(--ink)]">
              {displayName}
            </p>
            <p className="mt-0.5 truncate text-[12px] text-[var(--muted)]">
              {displayRole}
            </p>
          </div>
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
