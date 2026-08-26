import { create } from "zustand";

export interface HeaderNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: "info" | "success" | "warning" | "error";
  link?: string;
}

export interface TeamItem {
  name: string;
  plan: string;
  logoText?: string;
}

interface AppState {
  // Page Title / Header context
  pageTitle: string | null;
  setPageTitle: (title: string | null) => void;

  // Command Palette / Global Search
  isCommandOpen: boolean;
  searchQuery: string;
  setCommandOpen: (open: boolean) => void;
  toggleCommand: () => void;
  setSearchQuery: (query: string) => void;

  // Notifications
  notifications: HeaderNotification[];
  unreadCount: number;
  addNotification: (notification: Omit<HeaderNotification, "id" | "time" | "read"> & { id?: string; time?: string; read?: boolean }) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotifications: () => void;
  removeNotification: (id: string) => void;

  // Teams & Workspace
  teams: TeamItem[];
  activeTeam: TeamItem;
  setActiveTeam: (team: TeamItem) => void;
  addTeam: (team: TeamItem) => void;
}

const initialNotifications: HeaderNotification[] = [
  {
    id: "notif-1",
    title: "Leave Approved",
    message: "Your casual leave request for next Monday has been approved by your manager.",
    time: "10 mins ago",
    read: false,
    type: "success",
    link: "/time-off",
  },
  {
    id: "notif-2",
    title: "Daily Attendance Reminder",
    message: "Don't forget to clock in your daily attendance.",
    time: "1 hour ago",
    read: false,
    type: "info",
    link: "/attendance",
  },
  {
    id: "notif-3",
    title: "Payroll Generated",
    message: "Monthly payroll payslips for the previous cycle have been processed.",
    time: "Yesterday",
    read: true,
    type: "info",
    link: "/payroll",
  },
  {
    id: "notif-4",
    title: "Policy Update",
    message: "New HR holidays schedule has been published for Q3.",
    time: "2 days ago",
    read: true,
    type: "warning",
    link: "/holidays",
  },
];

const initialTeams: TeamItem[] = [
  { name: "Dayflow Inc", plan: "Enterprise", logoText: "AI" },
  { name: "Dayflow Corp.", plan: "Startup", logoText: "AC" },
  { name: "Evil Corp.", plan: "Free", logoText: "EC" },
];

export const useAppStore = create<AppState>((set, get) => ({
  pageTitle: null,
  setPageTitle: (title) => set({ pageTitle: title }),

  isCommandOpen: false,
  searchQuery: "",
  setCommandOpen: (open) => set({ isCommandOpen: open }),
  toggleCommand: () => set((state) => ({ isCommandOpen: !state.isCommandOpen })),
  setSearchQuery: (query) => set({ searchQuery: query }),

  notifications: initialNotifications,
  unreadCount: initialNotifications.filter((n) => !n.read).length,

  addNotification: (notification) =>
    set((state) => {
      const newNotif: HeaderNotification = {
        id: notification.id || `notif-${Date.now()}`,
        time: notification.time || "Just now",
        read: notification.read ?? false,
        title: notification.title,
        message: notification.message,
        type: notification.type,
        link: notification.link,
      };
      const updated = [newNotif, ...state.notifications];
      return {
        notifications: updated,
        unreadCount: updated.filter((n) => !n.read).length,
      };
    }),

  markAsRead: (id) =>
    set((state) => {
      const updated = state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      );
      return {
        notifications: updated,
        unreadCount: updated.filter((n) => !n.read).length,
      };
    }),

  markAllAsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    })),

  clearNotifications: () =>
    set({
      notifications: [],
      unreadCount: 0,
    }),

  removeNotification: (id) =>
    set((state) => {
      const updated = state.notifications.filter((n) => n.id !== id);
      return {
        notifications: updated,
        unreadCount: updated.filter((n) => !n.read).length,
      };
    }),

  teams: initialTeams,
  activeTeam: initialTeams[0],
  setActiveTeam: (team) => set({ activeTeam: team }),
  addTeam: (team) =>
    set((state) => ({
      teams: [...state.teams, team],
      activeTeam: team,
    })),
}));
