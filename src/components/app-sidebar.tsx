"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { UserProfile } from "@/components/user-profile";
import {
  sidebarSections,
  dayflowWorkspace,
  type DayflowRole,
  type SidebarItem,
  type SidebarChildItem,
} from "@/constants/sidebar";

/**
 * Checks if the current pathname matches a route or any of its aliases/children
 */
function isRouteActive(
  pathname: string,
  targetUrl: string,
  matchUrls?: string[]
): boolean {
  if (!pathname || !targetUrl) return false;

  if (pathname === targetUrl) return true;

  if (targetUrl === "/" || targetUrl === "/dashboard") {
    return pathname === targetUrl;
  }

  if (
    matchUrls &&
    matchUrls.some((m) => pathname === m || pathname.startsWith(`${m}/`))
  ) {
    return true;
  }

  if (pathname.startsWith(`${targetUrl}/`)) {
    return true;
  }

  return false;
}

function isChildActive(pathname: string, child: SidebarChildItem): boolean {
  return isRouteActive(pathname, child.url, child.matchUrls);
}

function isParentActive(pathname: string, item: SidebarItem): boolean {
  if (isRouteActive(pathname, item.url, item.matchUrls)) return true;
  if (item.items && item.items.some((child) => isChildActive(pathname, child))) {
    return true;
  }
  return false;
}

export function AppSidebar({
  role: _role = "employee",
  ...props
}: React.ComponentProps<typeof Sidebar> & { role?: DayflowRole }) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  const [openGroups, setOpenGroups] = React.useState<Record<string, boolean>>({});

  // Auto-expand any group whose children match the current route
  React.useEffect(() => {
    if (!pathname) return;

    setOpenGroups((prev) => {
      const next = { ...prev };
      for (const section of sidebarSections) {
        for (const item of section.items) {
          if (item.items && item.items.length > 0 && isParentActive(pathname, item)) {
            next[item.title] = true;
          }
        }
      }
      return next;
    });
  }, [pathname]);

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-[var(--rule)] bg-[var(--bg)] text-[var(--ink)]"
      {...props}
    >
      {/* Sidebar Header: Wordmark "Dayflow" + "People operations" when expanded; compact monogram when collapsed */}
      <SidebarHeader className="h-16 justify-center border-b border-[var(--rule)] px-4 group-data-[collapsible=icon]:px-2">
        <Link
          href="/dashboard"
          onClick={() => setOpenMobile(false)}
          aria-label="Dayflow Dashboard"
          className="group flex items-center gap-2.5 rounded-lg p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] group-data-[collapsible=icon]:justify-center"
        >
          <span className="hidden font-display text-[22px] font-semibold leading-none text-[var(--ink)] group-data-[collapsible=icon]:block">
            D
          </span>
          <div className="min-w-0 group-data-[collapsible=icon]:hidden">
            <span className="font-display block truncate text-[24px] font-semibold leading-none tracking-[-0.02em] text-[var(--ink)]">
              {dayflowWorkspace.name}
            </span>
            <span className="mt-1 block truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              {dayflowWorkspace.subtitle}
            </span>
          </div>
        </Link>
      </SidebarHeader>

      {/* Navigation Groups */}
      <SidebarContent className="px-2 py-4 gap-4 overflow-y-auto group-data-[collapsible=icon]:px-0">
        {sidebarSections.map((section) => (
          <SidebarGroup key={section.label} className="px-1 py-0">
            <SidebarGroupLabel className="px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              {section.label}
            </SidebarGroupLabel>

            <SidebarMenu>
              {section.items.map((item) => {
                const hasChildren = Boolean(item.items && item.items.length > 0);
                const parentActive = isParentActive(pathname, item);
                const exactParentActive = pathname === item.url;
                const isExpanded = openGroups[item.title] ?? parentActive;
                const Icon = item.icon;

                if (!hasChildren) {
                  const isActive = isRouteActive(pathname, item.url, item.matchUrls);
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        isActive={isActive}
                        tooltip={item.title}
                        className={cn(
                          "h-10 rounded-lg px-3 text-[13px] font-medium transition-colors duration-120",
                          isActive
                            ? "bg-[var(--surface-tint)] font-semibold text-[var(--ink)]"
                            : "text-[var(--ink)] hover:bg-[var(--surface-hover)]"
                        )}
                        render={
                          <Link
                            href={item.url}
                            onClick={() => setOpenMobile(false)}
                            aria-current={isActive ? "page" : undefined}
                          />
                        }
                      >
                        <Icon
                          className={cn(
                            "size-4 shrink-0 transition-colors",
                            isActive ? "text-[var(--accent)]" : "text-[var(--muted)]"
                          )}
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                }

                return (
                  <Collapsible
                    key={item.title}
                    open={isExpanded}
                    onOpenChange={(open) =>
                      setOpenGroups((prev) => ({ ...prev, [item.title]: open }))
                    }
                    render={<SidebarMenuItem />}
                  >
                    <SidebarMenuButton
                      isActive={parentActive}
                      tooltip={item.title}
                      className={cn(
                        "h-10 rounded-lg px-3 text-[13px] font-medium transition-colors duration-120",
                        parentActive
                          ? "bg-[var(--surface-tint)] font-semibold text-[var(--ink)]"
                          : "text-[var(--ink)] hover:bg-[var(--surface-hover)]"
                      )}
                      render={
                        <Link
                          href={item.url}
                          onClick={() => setOpenMobile(false)}
                          aria-current={exactParentActive ? "page" : undefined}
                        />
                      }
                    >
                      <Icon
                        className={cn(
                          "size-4 shrink-0 transition-colors",
                          parentActive ? "text-[var(--accent)]" : "text-[var(--muted)]"
                        )}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span>{item.title}</span>
                    </SidebarMenuButton>

                    <CollapsibleTrigger
                      render={
                        <SidebarMenuAction
                          aria-label={`Toggle ${item.title} sub-pages`}
                          className="top-2 text-[var(--muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)] data-[panel-open]:rotate-90 transition-transform duration-150"
                        />
                      }
                    >
                      <ChevronRight
                        className={cn(
                          "size-4 transition-transform duration-150",
                          isExpanded && "rotate-90",
                          parentActive ? "text-[var(--accent)]" : "text-[var(--muted)]"
                        )}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </CollapsibleTrigger>

                    <CollapsibleContent>
                      <SidebarMenuSub className="border-l border-[var(--rule)] ml-4 pl-2.5 my-1">
                        {item.items?.map((child) => {
                          const childIsActive = isChildActive(pathname, child);
                          return (
                            <SidebarMenuSubItem key={child.title}>
                              <SidebarMenuSubButton
                                isActive={childIsActive}
                                className={cn(
                                  "min-h-[34px] rounded-md px-2.5 text-[13px] transition-colors duration-120",
                                  childIsActive
                                    ? "bg-[var(--surface-hover)] font-semibold text-[var(--accent)]"
                                    : "text-[var(--muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]"
                                )}
                                render={
                                  <Link
                                    href={child.url}
                                    onClick={() => setOpenMobile(false)}
                                    aria-current={childIsActive ? "page" : undefined}
                                  />
                                }
                              >
                                <span>{child.title}</span>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          );
                        })}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </Collapsible>
                );
              })}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>

      {/* Sidebar Footer: Reusable Authenticated UserProfile */}
      <SidebarFooter className="border-t border-[var(--rule)] p-3 group-data-[collapsible=icon]:p-2">
        <UserProfile variant="sidebar" />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
