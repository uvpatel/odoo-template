"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Bell,
  Clock,
  LogIn,
  LogOut,
  Sparkles,
  User,
  Settings,
  CreditCard,
  CheckCircle2,
  AlertTriangle,
  Info,
  Calendar,
  Users,
  Building2,
  FileText,
  Sliders,
  X,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Moon,
  Sun,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { AppBreadcrumb } from "@/components/app-breadcrumb";
import { ModeToggle } from "@/components/modetoggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

// Zustand Stores
import { useAppStore, type HeaderNotification } from "@/stores/use-app-store";
import { useAuthStore } from "@/stores/use-auth-store";
import { useAttendanceStore } from "@/stores/use-attendance-store";
import { useTheme } from "next-themes";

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
  description,
  breadcrumbs,
  children,
  actions,
  className,
  showBreadcrumbs = true,
  showSearch = true,
  showClockInOut = true,
  showNotifications = true,
  showThemeToggle = true,
  showUserMenu = true,
}: SiteHeaderProps) {
  const router = useRouter();
  const { setTheme, theme } = useTheme();

  // Zustand App State
  const pageTitle = useAppStore((state) => state.pageTitle);
  const isCommandOpen = useAppStore((state) => state.isCommandOpen);
  const setCommandOpen = useAppStore((state) => state.setCommandOpen);
  const toggleCommand = useAppStore((state) => state.toggleCommand);
  const notifications = useAppStore((state) => state.notifications);
  const unreadCount = useAppStore((state) => state.unreadCount);
  const markAsRead = useAppStore((state) => state.markAsRead);
  const markAllAsRead = useAppStore((state) => state.markAllAsRead);
  const clearNotifications = useAppStore((state) => state.clearNotifications);
  const activeTeam = useAppStore((state) => state.activeTeam);

  // Zustand Auth State
  const user = useAuthStore((state) => state.user);
  const isLoggingOut = useAuthStore((state) => state.isLoggingOut);
  const logout = useAuthStore((state) => state.logout);
  const getInitials = useAuthStore((state) => state.getInitials);

  // Zustand Attendance State
  const isCheckedIn = useAttendanceStore((state) => state.isCheckedIn);
  const userCheckIn = useAttendanceStore((state) => state.userCheckIn);
  const actionLoading = useAttendanceStore((state) => state.actionLoading);
  const checkIn = useAttendanceStore((state) => state.checkIn);
  const checkOut = useAttendanceStore((state) => state.checkOut);

  // Search & Navigation in Command Palette
  const [paletteSearch, setPaletteSearch] = React.useState("");

  // Keyboard shortcut listener (Cmd+K / Ctrl+K)
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        toggleCommand();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleCommand]);

  const activeTitle = title || pageTitle;

  const quickNavItems = [
    { label: "Dashboard", href: "/dashboard", icon: Sparkles, category: "Navigation" },
    { label: "Employees & Directory", href: "/people", icon: Users, category: "Navigation" },
    { label: "Attendance & Logs", href: "/attendance", icon: Clock, category: "Navigation" },
    { label: "Time Off & Balances", href: "/time-off", icon: Calendar, category: "Navigation" },
    { label: "Leave Approvals", href: "/approvels/leave", icon: CheckCircle2, category: "Navigation" },
    { label: "Payroll & Payslips", href: "/payroll", icon: CreditCard, category: "Navigation" },
    { label: "Organization & Structure", href: "/organization", icon: Building2, category: "Navigation" },
    { label: "Holiday Calendar", href: "/holidays", icon: Calendar, category: "Navigation" },
    { label: "HRMS Settings", href: "/settings", icon: Settings, category: "Settings" },
    { label: "Subscription & Billing", href: "/settings/billing", icon: FileText, category: "Settings" },
  ];

  const quickActions = [
    {
      label: isCheckedIn ? "Punch Clock Out" : "Punch Clock In",
      action: () => (isCheckedIn ? checkOut() : checkIn()),
      icon: isCheckedIn ? LogOut : LogIn,
      badge: isCheckedIn ? "Active" : "Ready",
    },
    {
      label: "Apply for Leave",
      action: () => router.push("/time-off"),
      icon: Calendar,
    },
    {
      label: "Add New Employee",
      action: () => router.push("/people"),
      icon: Users,
    },
    {
      label: "Switch to " + (theme === "dark" ? "Light Mode" : "Dark Mode"),
      action: () => setTheme(theme === "dark" ? "light" : "dark"),
      icon: theme === "dark" ? Sun : Moon,
    },
  ];

  const filteredNavItems = quickNavItems.filter((item) =>
    item.label.toLowerCase().includes(paletteSearch.toLowerCase())
  );

  const filteredActions = quickActions.filter((item) =>
    item.label.toLowerCase().includes(paletteSearch.toLowerCase())
  );

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 flex h-16 shrink-0 items-center justify-between gap-4 border-b bg-background/95 px-4 backdrop-blur supports-backdrop-filter:bg-background/80 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-14 lg:px-6",
          className
        )}
      >
        {/* Left Side: Sidebar Toggle + Breadcrumb/Title */}
        <div className="flex items-center gap-2 min-w-0">
          <SidebarTrigger className="-ml-1 text-muted-foreground hover:text-foreground" />

          <Separator
            orientation="vertical"
            className="mx-1 data-[orientation=vertical]:h-4 hidden sm:block"
          />

          {showBreadcrumbs && (
            <div className="flex items-center gap-2 truncate">
              {activeTitle ? (
                <div className="flex items-center gap-2">
                  <Link
                    href="/dashboard"
                    className="text-xs text-muted-foreground hover:text-foreground hidden sm:inline"
                  >
                    Dashboard
                  </Link>
                  <span className="text-muted-foreground hidden sm:inline">/</span>
                  <span className="text-sm font-semibold tracking-tight text-foreground truncate">
                    {activeTitle}
                  </span>
                </div>
              ) : (
                breadcrumbs || <AppBreadcrumb />
              )}
            </div>
          )}
        </div>

        {/* Center / Global Search Trigger */}
        {showSearch && (
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <button
              onClick={() => setCommandOpen(true)}
              className="flex w-full items-center justify-between rounded-lg border border-input bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground shadow-xs transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <div className="flex items-center gap-2">
                <Search className="size-3.5 text-muted-foreground" />
                <span>Search pages, employees, actions...</span>
              </div>
              <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                <span className="text-xs">⌘</span>K
              </kbd>
            </button>
          </div>
        )}

        {/* Right Side: Quick Clock Widget, Notifications, Theme, User */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Mobile Search Icon Button */}
          {showSearch && (
            <Button
              variant="ghost"
              size="icon"
              className="size-8 md:hidden text-muted-foreground"
              onClick={() => setCommandOpen(true)}
            >
              <Search className="size-4" />
              <span className="sr-only">Search</span>
            </Button>
          )}

          {/* Quick Punch / Attendance Clock Widget */}
          {showClockInOut && (
            <div className="hidden sm:flex items-center">
              {isCheckedIn ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => checkOut()}
                  disabled={actionLoading}
                  className="h-8 gap-2 border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 hover:text-emerald-800 text-xs font-medium"
                >
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500"></span>
                  </span>
                  <span className="hidden lg:inline">
                    {userCheckIn?.checkInTime ? `In: ${userCheckIn.checkInTime}` : "Clocked In"}
                  </span>
                  <LogOut className="size-3.5 ml-0.5" />
                  <span>Clock Out</span>
                </Button>
              ) : (
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => checkIn()}
                  disabled={actionLoading}
                  className="h-8 gap-1.5 text-xs font-medium bg-primary text-primary-foreground shadow-xs hover:bg-primary/90"
                >
                  <LogIn className="size-3.5" />
                  <span>Clock In</span>
                </Button>
              )}
            </div>
          )}

          {/* Notifications Dropdown */}
          {showNotifications && (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="relative size-8 text-muted-foreground hover:text-foreground"
                  />
                }
              >
                <Bell className="size-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75"></span>
                    <span className="relative inline-flex size-2 rounded-full bg-rose-500"></span>
                  </span>
                )}
                <span className="sr-only">Notifications</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 p-0 shadow-lg">
                <div className="flex items-center justify-between border-b px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-foreground">Notifications</span>
                    {unreadCount > 0 && (
                      <Badge variant="secondary" className="px-1.5 py-0 text-[10px] font-medium">
                        {unreadCount} new
                      </Badge>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllAsRead}
                      className="text-[11px] font-medium text-primary hover:underline"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-[300px] overflow-y-auto divide-y divide-border/40">
                  {notifications.length === 0 ? (
                    <div className="py-8 text-center text-xs text-muted-foreground">
                      No notifications at this time.
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => {
                          markAsRead(n.id);
                          if (n.link) router.push(n.link);
                        }}
                        className={cn(
                          "flex items-start gap-3 p-3 text-left transition-colors hover:bg-muted/50 cursor-pointer",
                          !n.read && "bg-primary/5"
                        )}
                      >
                        <div className="mt-0.5 shrink-0">
                          {n.type === "success" && (
                            <CheckCircle2 className="size-4 text-emerald-500" />
                          )}
                          {n.type === "warning" && (
                            <AlertTriangle className="size-4 text-amber-500" />
                          )}
                          {n.type === "info" && <Info className="size-4 text-sky-500" />}
                          {n.type === "error" && <X className="size-4 text-rose-500" />}
                        </div>
                        <div className="flex-1 min-w-0 space-y-0.5">
                          <div className="flex items-center justify-between gap-1">
                            <p
                              className={cn(
                                "text-xs leading-none truncate",
                                !n.read ? "font-semibold text-foreground" : "text-foreground/80"
                              )}
                            >
                              {n.title}
                            </p>
                            <span className="text-[10px] text-muted-foreground shrink-0">
                              {n.time}
                            </span>
                          </div>
                          <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                            {n.message}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="flex items-center justify-between border-t bg-muted/20 px-4 py-2">
                  <button
                    onClick={clearNotifications}
                    className="text-[11px] text-muted-foreground hover:text-foreground"
                  >
                    Clear all
                  </button>
                  <Link
                    href="/settings"
                    className="text-[11px] font-medium text-primary hover:underline"
                  >
                    Notification settings
                  </Link>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {/* Theme Toggle */}
          {showThemeToggle && <ModeToggle />}

          {/* Custom Action Slots */}
          {actions}

          {/* User Profile Menu */}
          {showUserMenu && (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="sm"
                    className="relative size-8 rounded-full p-0 border border-border/60 hover:ring-2 hover:ring-primary/20"
                  />
                }
              >
                <Avatar className="size-8">
                  <AvatarImage src={user?.image || ""} alt={user?.name || "User"} />
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xs">
                    {getInitials()}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 shadow-lg">
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="p-0 font-normal">
                    <div className="flex items-center gap-2.5 px-3 py-2.5 text-left text-sm">
                      <Avatar className="size-8">
                        <AvatarImage src={user?.image || ""} alt={user?.name || "User"} />
                        <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xs">
                          {getInitials()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="grid flex-1 text-left text-xs leading-tight">
                        <span className="truncate font-semibold text-foreground">
                          {user?.name || "Alex Morgan"}
                        </span>
                        <span className="truncate text-[11px] text-muted-foreground">
                          {user?.email || "alex.morgan@example.com"}
                        </span>
                        <span className="text-[10px] text-primary/80 font-medium mt-0.5">
                          {activeTeam.name} ({activeTeam.plan})
                        </span>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuGroup>
                  <DropdownMenuItem
                    onClick={() => router.push("/dashboard")}
                    className="cursor-pointer gap-2"
                  >
                    <Sparkles className="size-3.5 text-primary" />
                    <span>Dashboard</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => router.push("/people")}
                    className="cursor-pointer gap-2"
                  >
                    <Users className="size-3.5" />
                    <span>Employee Directory</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => router.push("/settings/billing")}
                    className="cursor-pointer gap-2"
                  >
                    <CreditCard className="size-3.5" />
                    <span>Plan & Billing</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => router.push("/settings")}
                    className="cursor-pointer gap-2"
                  >
                    <Settings className="size-3.5" />
                    <span>System Settings</span>
                  </DropdownMenuItem>
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={() => logout(() => router.push("/sign-in"))}
                  disabled={isLoggingOut}
                  className="cursor-pointer gap-2 text-destructive focus:bg-destructive/10 focus:text-destructive"
                >
                  {isLoggingOut ? (
                    <Loader2 className="size-3.5 animate-spin" />
                  ) : (
                    <LogOut className="size-3.5" />
                  )}
                  <span>{isLoggingOut ? "Signing out..." : "Sign Out"}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </header>

      {/* Global Command Palette Dialog (⌘K) */}
      <Dialog open={isCommandOpen} onOpenChange={setCommandOpen}>
        <DialogContent className="max-w-xl p-0 gap-0 overflow-hidden shadow-2xl rounded-xl">
          <DialogHeader className="sr-only">
            <DialogTitle>Quick Search and Command Menu</DialogTitle>
          </DialogHeader>

          {/* Search Input Bar */}
          <div className="flex items-center border-b px-3.5 py-2.5">
            <Search className="size-4 text-muted-foreground mr-2.5 shrink-0" />
            <input
              value={paletteSearch}
              onChange={(e) => setPaletteSearch(e.target.value)}
              placeholder="Search HRMS modules, team members, quick actions..."
              className="flex h-8 w-full rounded-md bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              autoFocus
            />
            {paletteSearch && (
              <button
                onClick={() => setPaletteSearch("")}
                className="text-xs text-muted-foreground hover:text-foreground p-1"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          {/* Search Results / Action list */}
          <div className="max-h-[380px] overflow-y-auto p-2 space-y-4">
            {/* Quick Actions */}
            {filteredActions.length > 0 && (
              <div>
                <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Quick Actions
                </div>
                <div className="space-y-1 mt-1">
                  {filteredActions.map((action, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        action.action();
                        setCommandOpen(false);
                      }}
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground text-left"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="flex size-6 items-center justify-center rounded-md border bg-background">
                          <action.icon className="size-3.5 text-primary" />
                        </div>
                        <span>{action.label}</span>
                      </div>
                      {action.badge && (
                        <Badge variant="outline" className="text-[10px] py-0 px-1.5">
                          {action.badge}
                        </Badge>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation Routes */}
            {filteredNavItems.length > 0 && (
              <div>
                <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Navigation & Pages
                </div>
                <div className="space-y-1 mt-1">
                  {filteredNavItems.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        router.push(item.href);
                        setCommandOpen(false);
                      }}
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground text-left"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="flex size-6 items-center justify-center rounded-md border bg-muted/40">
                          <item.icon className="size-3.5 text-muted-foreground" />
                        </div>
                        <span>{item.label}</span>
                      </div>
                      <ChevronRight className="size-3 text-muted-foreground" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {filteredActions.length === 0 && filteredNavItems.length === 0 && (
              <div className="py-8 text-center text-xs text-muted-foreground">
                No matching results found for &ldquo;{paletteSearch}&rdquo;
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t bg-muted/30 px-3.5 py-2 text-[11px] text-muted-foreground">
            <div className="flex items-center gap-2">
              <span>Use</span>
              <kbd className="rounded border bg-background px-1 py-0.5 text-[10px]">Enter</kbd>
              <span>to select</span>
            </div>
            <div className="flex items-center gap-2">
              <span>Press</span>
              <kbd className="rounded border bg-background px-1 py-0.5 text-[10px]">Esc</kbd>
              <span>to close</span>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default SiteHeader;
