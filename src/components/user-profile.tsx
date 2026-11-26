"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronsUpDown, LogIn, LogOut, Settings, User } from "lucide-react";
import { useSession, signOut } from "@/lib/auth-client";
import { computeInitials } from "@/stores/use-auth-store";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export interface UserProfileProps {
  variant?: "sidebar" | "header";
  className?: string;
}

export function UserProfile({ variant = "header", className }: UserProfileProps) {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [isSigningOut, setIsSigningOut] = React.useState(false);

  const user = session?.user;
  const userRole = (user as { role?: string } | undefined)?.role;
  const displayName = user?.name?.trim() || user?.email?.split("@")[0] || "Account";
  const displayEmail = user?.email || "";
  const secondaryText = userRole || displayEmail;
  const initials = computeInitials(user?.name, user?.email);

  const handleSignOut = async () => {
    if (isSigningOut) return;
    setIsSigningOut(true);
    try {
      await signOut({
        fetchOptions: {
          onSuccess: () => {
            router.replace("/sign-in");
            router.refresh();
          },
        },
      });
    } finally {
      setIsSigningOut(false);
    }
  };

  if (variant === "sidebar") {
    return (
      <SidebarUserMenu
        isPending={isPending}
        user={user}
        displayName={displayName}
        displayEmail={displayEmail}
        secondaryText={secondaryText}
        initials={initials}
        isSigningOut={isSigningOut}
        onSignOut={handleSignOut}
        className={className}
      />
    );
  }

  if (isPending) {
    return (
      <Skeleton
        className={cn("size-10 rounded-full", className)}
        aria-label="Loading user profile"
      />
    );
  }

  if (!user) {
    return (
      <Link
        href="/sign-in"
        className={cn(
          "inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--rule)] px-3.5 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors",
          className
        )}
      >
        <LogIn className="size-3.5" aria-hidden="true" />
        Sign in
      </Link>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            aria-label={`User menu for ${displayName}`}
            className={cn(
              "flex size-10 cursor-pointer items-center justify-center rounded-full border border-[var(--avatar-line)] bg-[var(--surface-tint)] hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-opacity",
              className
            )}
          />
        }
      >
        <Avatar className="size-9">
          {user.image ? <AvatarImage src={user.image} alt={displayName} /> : null}
          <AvatarFallback className="bg-[var(--surface-tint)] font-display text-xs font-semibold text-[var(--ink)]">
            {initials}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-56 border border-[var(--rule)] bg-[var(--bg)] p-1 text-[var(--ink)] shadow-md"
      >
        <DropdownMenuLabel className="px-3 py-2 text-xs">
          <p className="truncate font-semibold text-[var(--ink)]">{displayName}</p>
          {displayEmail ? (
            <p className="truncate text-[11px] font-normal text-[var(--muted)]">
              {displayEmail}
            </p>
          ) : null}
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-[var(--rule)]" />
        <DropdownMenuItem
          render={<Link href="/people/profile" />}
          className="cursor-pointer gap-2 text-xs hover:bg-[var(--surface-hover)]"
        >
          <User className="size-3.5 text-[var(--muted)]" aria-hidden="true" />
          My profile
        </DropdownMenuItem>
        <DropdownMenuItem
          render={<Link href="/settings" />}
          className="cursor-pointer gap-2 text-xs hover:bg-[var(--surface-hover)]"
        >
          <Settings className="size-3.5 text-[var(--muted)]" aria-hidden="true" />
          Account settings
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-[var(--rule)]" />
        <DropdownMenuItem
          onClick={handleSignOut}
          disabled={isSigningOut}
          className="cursor-pointer gap-2 text-xs text-[var(--warn-text)] hover:bg-[var(--surface-hover)]"
        >
          <LogOut className="size-3.5" aria-hidden="true" />
          {isSigningOut ? "Signing out…" : "Sign out"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SidebarUserMenu({
  isPending,
  user,
  displayName,
  displayEmail,
  secondaryText,
  initials,
  isSigningOut,
  onSignOut,
  className,
}: {
  isPending: boolean;
  user: { name?: string | null; email?: string | null; image?: string | null } | null | undefined;
  displayName: string;
  displayEmail: string;
  secondaryText: string;
  initials: string;
  isSigningOut: boolean;
  onSignOut: () => void;
  className?: string;
}) {
  const { isMobile, setOpenMobile } = useSidebar();

  if (isPending) {
    return (
      <SidebarMenu className={className}>
        <SidebarMenuItem>
          <div
            className="flex items-center gap-3 p-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0"
            aria-label="Loading user profile"
          >
            <Skeleton className="size-9 shrink-0 rounded-full" />
            <div className="min-w-0 flex-1 space-y-1.5 group-data-[collapsible=icon]:hidden">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-3 w-32" />
            </div>
          </div>
        </SidebarMenuItem>
      </SidebarMenu>
    );
  }

  if (!user) {
    return (
      <SidebarMenu className={className}>
        <SidebarMenuItem>
          <SidebarMenuButton
            tooltip="Sign in"
            render={
              <Link
                href="/sign-in"
                onClick={() => setOpenMobile(false)}
              />
            }
          >
            <LogIn className="size-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
            <span>Sign in</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    );
  }

  return (
    <SidebarMenu className={className}>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton
                size="lg"
                tooltip={displayName}
                className="h-auto py-2 hover:bg-[var(--surface-hover)] data-[popup-open]:bg-[var(--surface-hover)] group-data-[collapsible=icon]:!p-1"
              />
            }
          >
            <Avatar className="size-9 shrink-0 border border-[var(--avatar-line)]">
              {user.image ? <AvatarImage src={user.image} alt={displayName} /> : null}
              <AvatarFallback className="bg-[var(--surface-tint)] font-display text-xs font-semibold text-[var(--ink)]">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden">
              <p className="truncate text-[14px] font-semibold text-[var(--ink)]">
                {displayName}
              </p>
              {secondaryText ? (
                <p className="mt-0.5 truncate text-[12px] text-[var(--muted)]">
                  {secondaryText}
                </p>
              ) : null}
            </div>
            <ChevronsUpDown
              className="ml-auto size-4 shrink-0 text-[var(--muted)] group-data-[collapsible=icon]:hidden"
              aria-hidden="true"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side={isMobile ? "top" : "right"}
            align="end"
            sideOffset={8}
            className="w-56 border border-[var(--rule)] bg-[var(--bg)] p-1 text-[var(--ink)] shadow-md"
          >
            <DropdownMenuLabel className="px-3 py-2 text-xs">
              <p className="truncate font-semibold text-[var(--ink)]">{displayName}</p>
              {displayEmail ? (
                <p className="truncate text-[11px] font-normal text-[var(--muted)]">
                  {displayEmail}
                </p>
              ) : null}
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-[var(--rule)]" />
            <DropdownMenuItem
              render={
                <Link
                  href="/people/profile"
                  onClick={() => setOpenMobile(false)}
                />
              }
              className="cursor-pointer gap-2 text-xs hover:bg-[var(--surface-hover)]"
            >
              <User className="size-3.5 text-[var(--muted)]" aria-hidden="true" />
              My profile
            </DropdownMenuItem>
            <DropdownMenuItem
              render={
                <Link
                  href="/settings"
                  onClick={() => setOpenMobile(false)}
                />
              }
              className="cursor-pointer gap-2 text-xs hover:bg-[var(--surface-hover)]"
            >
              <Settings className="size-3.5 text-[var(--muted)]" aria-hidden="true" />
              Account settings
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-[var(--rule)]" />
            <DropdownMenuItem
              onClick={onSignOut}
              disabled={isSigningOut}
              className="cursor-pointer gap-2 text-xs text-[var(--warn-text)] hover:bg-[var(--surface-hover)]"
            >
              <LogOut className="size-3.5" aria-hidden="true" />
              {isSigningOut ? "Signing out…" : "Sign out"}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
