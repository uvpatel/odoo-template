"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Bell, Sun, Moon, Menu } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/components/ui/sidebar";
import { useAppStore } from "@/stores/use-app-store";
import { useAttendanceStore } from "@/stores/use-attendance-store";
import { useAuthStore } from "@/stores/use-auth-store";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface SiteHeaderProps {
  title?: string;
  description?: string;
  breadcrumbs?: React.ReactNode;
  children?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
  showBreadcrumbs?: boolean;
  showSearch?: boolean;
  showClockInOut?: boolean;
  showNotifications?: boolean;
  showThemeToggle?: boolean;
  showUserMenu?: boolean;
}

export function SiteHeader({
  title,
  showSearch = true,
  showNotifications = true,
  showThemeToggle = true,
  showUserMenu = true,
}: SiteHeaderProps = {}) {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const { toggleSidebar } = useSidebar();

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const getInitials = useAuthStore((state) => state.getInitials);

  const isCheckedIn = useAttendanceStore((state) => state.isCheckedIn);
  const userCheckIn = useAttendanceStore((state) => state.userCheckIn);

  const notifications = useAppStore((state) => state.notifications);
  const unreadCount = useAppStore((state) => state.unreadCount);
  const markAllAsRead = useAppStore((state) => state.markAllAsRead);

  const [mounted, setMounted] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState("");
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchValue.trim()) return;
    const term = searchValue.toLowerCase();
    if (term.includes("attend") || term.includes("clock")) router.push("/attendance");
    else if (term.includes("leave") || term.includes("time") || term.includes("vacation")) router.push("/time-off");
    else if (term.includes("pay") || term.includes("salary")) router.push("/payroll");
    else if (term.includes("people") || term.includes("employee")) router.push("/people");
    else router.push("/dashboard");
  };

  const displayName = user?.name || "Alex Morgan";
  const initials = getInitials() || "AM";
  const isDark = mounted && theme === "dark";

  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-[var(--rule)] bg-[var(--bg)] px-4 sm:px-6 lg:px-8">
      {/* Left: Mobile Drawer Trigger & Title (on smaller screens) */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleSidebar}
          aria-label="Toggle navigation menu"
          className="flex size-10 items-center justify-center rounded-lg text-[var(--ink)] hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] lg:hidden"
        >
          <Menu className="size-5" strokeWidth={1.6} />
        </button>
        <span className="font-display text-lg font-semibold text-[var(--ink)] lg:hidden">
          {title || "Dayflow"}
        </span>
      </div>

      {/* Middle: Search with bottom-border field (1px --ink), ⌘K hint (§7.2) */}
      {showSearch && (
        <form
          onSubmit={handleSearchSubmit}
          className="relative flex-1 max-w-md mx-4 hidden sm:block"
          role="search"
        >
          <div className="relative flex items-center">
            <Search
              className="absolute left-1 size-4 text-[var(--muted)] pointer-events-none"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search pages, employees, actions…"
              className="h-11 w-full border-b border-[var(--rule)] bg-transparent pl-8 pr-12 text-[14px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors duration-150 ease-[var(--ease-out)]"
            />
            <kbd className="pointer-events-none absolute right-1 hidden sm:inline-flex items-center rounded border border-[var(--rule)] bg-[var(--surface-hover)] px-1.5 py-0.5 text-[11px] font-mono text-[var(--muted)]">
              ⌘K
            </kbd>
          </div>
        </form>
      )}

      {/* Right Controls: In-chip, Theme Toggle, Notification Bell, User Avatar (§7.2) */}
      <div className="flex items-center gap-3 ml-auto">
        {isCheckedIn && (
          <span className="hidden md:inline-flex items-center rounded-full border border-[var(--ok-fill)]/25 bg-[var(--surface-tint)] px-3 py-1 text-[12px] font-medium tabular-nums text-[var(--ok-text)]">
            <span className="mr-1.5 size-1.5 rounded-full bg-[var(--ok-fill)]" aria-hidden="true" />
            In: {userCheckIn?.checkInTime || "09:05 AM"}
          </span>
        )}

        {/* Theme Toggle Button */}
        {showThemeToggle && (
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full text-[var(--ink)] hover:bg-[var(--surface-hover)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-[transform,background-color] duration-150 ease-[var(--ease-out)]"
          >
            {isDark ? (
              <Sun className="size-5" strokeWidth={1.6} />
            ) : (
              <Moon className="size-5" strokeWidth={1.6} />
            )}
          </button>
        )}

        {/* Notifications Dropdown */}
        {showNotifications && (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <button
                  type="button"
                  aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ""}`}
                  className="relative flex size-10 items-center justify-center rounded-full text-[var(--ink)] hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors"
                />
              }
            >
              <Bell className="size-5" strokeWidth={1.6} />
              {unreadCount > 0 && (
                <span
                  className="absolute top-2.5 right-2.5 size-2 rounded-full bg-[var(--warn-fill)]"
                  aria-hidden="true"
                />
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-80 border border-[var(--rule)] bg-[var(--bg)] p-0 text-[var(--ink)] shadow-none"
            >
              <div className="flex items-center justify-between border-b border-[var(--rule)] px-4 py-3">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                  Notifications ({unreadCount})
                </span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllAsRead}
                    className="text-xs font-medium text-[var(--accent)] hover:underline"
                  >
                    Mark read
                  </button>
                )}
              </div>
              <div className="max-h-64 overflow-y-auto divide-y divide-[var(--rule)]">
                {notifications.length > 0 ? (
                  notifications.slice(0, 4).map((n) => (
                    <div
                      key={n.id}
                      className="p-3 text-xs hover:bg-[var(--surface-hover)] transition-colors"
                    >
                      <p className="font-semibold text-[var(--ink)]">{n.title}</p>
                      <p className="mt-0.5 text-[var(--muted)]">{n.message}</p>
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-center text-xs text-[var(--muted)]">
                    No new notifications
                  </div>
                )}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {/* User Profile Menu */}
        {showUserMenu && (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <button
                  type="button"
                  aria-label={`User menu for ${displayName}`}
                  className="flex size-10 items-center justify-center rounded-full border border-[var(--avatar-line)] bg-[var(--surface-tint)] font-display text-xs font-semibold text-[var(--ink)] hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                />
              }
            >
              {initials}
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-56 border border-[var(--rule)] bg-[var(--bg)] p-1 text-[var(--ink)] shadow-none"
            >
              <DropdownMenuLabel className="px-3 py-2 text-xs">
                <p className="font-semibold text-[var(--ink)]">{displayName}</p>
                <p className="text-[11px] text-[var(--muted)]">{user?.email || "alex@dayflow.com"}</p>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-[var(--rule)]" />
              <DropdownMenuItem
                render={<Link href="/people/profile" />}
                className="cursor-pointer text-xs hover:bg-[var(--surface-hover)]"
              >
                My profile
              </DropdownMenuItem>
              <DropdownMenuItem
                render={<Link href="/settings" />}
                className="cursor-pointer text-xs hover:bg-[var(--surface-hover)]"
              >
                Account settings
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-[var(--rule)]" />
              <DropdownMenuItem
                onClick={() => logout(() => router.push("/sign-in"))}
                className="cursor-pointer text-xs text-[var(--warn-text)] hover:bg-[var(--surface-hover)]"
              >
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  );
}

export default SiteHeader;
