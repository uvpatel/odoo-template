import { create } from "zustand";
import { toast } from "sonner";

export interface Department {
  id: number;
  name: string;
  description?: string;
  headName?: string;
  memberCount: number;
}

export interface Role {
  id: number;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
}

export interface Holiday {
  id: number;
  name: string;
  date: string;
  type: "public" | "national" | "optional" | string;
  description?: string;
}

interface OrganizationState {
  departments: Department[];
  roles: Role[];
  holidays: Holiday[];
  loading: boolean;
  error: string | null;

  // Actions
  fetchDepartments: () => Promise<void>;
  fetchRoles: () => Promise<void>;
  fetchHolidays: () => Promise<void>;
  addDepartment: (dept: Omit<Department, "id">) => Promise<boolean>;
  addHoliday: (holiday: Omit<Holiday, "id">) => Promise<boolean>;
}

const mockDepartments: Department[] = [
  { id: 1, name: "Engineering", description: "Software development and tech ops", headName: "Alex Morgan", memberCount: 24 },
  { id: 2, name: "Human Resources", description: "Talent acquisition & company culture", headName: "Sarah Connor", memberCount: 6 },
  { id: 3, name: "Finance", description: "Financial planning, accounting & payroll", headName: "John Doe", memberCount: 8 },
  { id: 4, name: "Product & Design", description: "UI/UX research and product strategy", headName: "Emma Watson", memberCount: 12 },
  { id: 5, name: "Sales & Marketing", description: "Enterprise client relations & outreach", headName: "Michael Scott", memberCount: 18 },
];

const mockRoles: Role[] = [
  { id: 1, name: "Super Admin", description: "Complete system access & configuration privileges", permissions: ["all"], userCount: 2 },
  { id: 2, name: "HR Manager", description: "Manage employees, approvals, leaves, and attendance", permissions: ["employees:read", "employees:write", "leaves:approve", "attendance:manage"], userCount: 4 },
  { id: 3, name: "Department Lead", description: "Team management and direct report approvals", permissions: ["team:read", "leaves:approve"], userCount: 8 },
  { id: 4, name: "Employee", description: "Standard self-service profile, leaves and attendance", permissions: ["self:read", "self:write"], userCount: 64 },
];

const mockHolidays: Holiday[] = [
  { id: 1, name: "New Year's Day", date: "2026-01-01", type: "national", description: "Celebration of the new calendar year" },
  { id: 2, name: "Republic Day", date: "2026-01-26", type: "national", description: "National holiday commemoration" },
  { id: 3, name: "Labor Day", date: "2026-05-01", type: "public", description: "International Workers' Day" },
  { id: 4, name: "Independence Day", date: "2026-08-15", type: "national", description: "Independence celebration" },
  { id: 5, name: "Gandhi Jayanti", date: "2026-10-02", type: "national", description: "Father of the nation birthday" },
  { id: 6, name: "Christmas Day", date: "2026-12-25", type: "public", description: "Year-end holiday" },
];

export const useOrganizationStore = create<OrganizationState>((set, get) => ({
  departments: mockDepartments,
  roles: mockRoles,
  holidays: mockHolidays,
  loading: false,
  error: null,

  fetchDepartments: async () => {
    set({ loading: true });
    try {
      const res = await fetch("/api/v1/departments");
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          set({ departments: data.data, loading: false });
          return;
        }
      }
      set({ loading: false });
    } catch {
      set({ loading: false });
    }
  },

  fetchRoles: async () => {
    set({ loading: true });
    // In future this can query backend roles api
    set({ loading: false });
  },

  fetchHolidays: async () => {
    set({ loading: true });
    try {
      const res = await fetch("/api/v1/holidays");
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          set({ holidays: data.data, loading: false });
          return;
        }
      }
      set({ loading: false });
    } catch {
      set({ loading: false });
    }
  },

  addDepartment: async (dept) => {
    try {
      const newDept: Department = {
        id: Date.now(),
        ...dept,
      };
      set((state) => ({ departments: [...state.departments, newDept] }));
      toast.success(`Department "${dept.name}" created successfully`);
      return true;
    } catch {
      toast.error("Failed to create department");
      return false;
    }
  },

  addHoliday: async (holiday) => {
    try {
      const newHoliday: Holiday = {
        id: Date.now(),
        ...holiday,
      };
      set((state) => ({ holidays: [...state.holidays, newHoliday] }));
      toast.success(`Holiday "${holiday.name}" scheduled`);
      return true;
    } catch {
      toast.error("Failed to add holiday");
      return false;
    }
  },
}));
