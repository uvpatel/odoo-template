import { create } from "zustand";
import { authClient } from "@/lib/auth-client";

export interface AuthUser {
  id?: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: string;
}

export interface AuthSession {
  user?: AuthUser | null;
  [key: string]: unknown;
}

interface AuthState {
  user: AuthUser | null;
  session: AuthSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isLoggingOut: boolean;
  setUser: (user: AuthUser | null) => void;
  setSession: (session: AuthSession | null) => void;
  setIsLoggingOut: (isLoggingOut: boolean) => void;
  getInitials: () => string;
  logout: (onSuccess?: () => void) => Promise<void>;
}

export function computeInitials(name?: string | null, email?: string | null): string {
  if (name && name.trim()) {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  }
  if (email && email.trim()) {
    return email.slice(0, 2).toUpperCase();
  }
  return "U";
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: {
    id: "1",
    name: "Alex Morgan",
    email: "alex.morgan@example.com",
    role: "Admin / HR Specialist",
    image: "",
  },
  session: null,
  isAuthenticated: true,
  isLoading: false,
  isLoggingOut: false,

  setUser: (user) =>
    set({
      user,
      isAuthenticated: !!user,
    }),

  setSession: (session) =>
    set({
      session,
      user: session?.user || get().user,
      isAuthenticated: !!session?.user,
    }),

  setIsLoggingOut: (isLoggingOut) => set({ isLoggingOut }),

  getInitials: () => {
    const { user } = get();
    return computeInitials(user?.name, user?.email);
  },

  logout: async (onSuccess) => {
    const { isLoggingOut } = get();
    if (isLoggingOut) return;

    set({ isLoggingOut: true });
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            set({ user: null, session: null, isAuthenticated: false, isLoggingOut: false });
            if (onSuccess) {
              onSuccess();
            } else if (typeof window !== "undefined") {
              window.location.href = "/sign-in";
            }
          },
        },
      });
    } catch (err) {
      console.error("Sign out error:", err);
      set({ isLoggingOut: false });
      if (typeof window !== "undefined") {
        window.location.href = "/sign-in";
      }
    }
  },
}));
