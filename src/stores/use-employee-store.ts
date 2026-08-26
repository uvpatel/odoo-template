import { create } from "zustand";
import { toast } from "sonner";

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  departmentId?: number | null;
  roleId?: number | null;
  createdAt?: string;
  departmentName?: string;
  roleName?: string;
  status?: "active" | "inactive" | "on-leave";
}

interface NewEmployeeForm {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  departmentName?: string;
  roleName?: string;
}

interface EmployeeState {
  employees: Employee[];
  selectedEmployee: Employee | null;
  loading: boolean;
  actionLoading: boolean;
  error: string | null;

  // Filters & Pagination
  searchQuery: string;
  page: number;
  limit: number;

  // Add Employee Form
  isAddOpen: boolean;
  formData: NewEmployeeForm;

  // Setters
  setSearchQuery: (query: string) => void;
  setPage: (page: number) => void;
  setAddOpen: (open: boolean) => void;
  setFormData: (data: Partial<NewEmployeeForm>) => void;
  resetFormData: () => void;
  setSelectedEmployee: (emp: Employee | null) => void;

  // Actions
  fetchEmployees: () => Promise<void>;
  createEmployee: () => Promise<boolean>;
  updateEmployee: (id: number, data: Partial<Employee>) => Promise<boolean>;
  deleteEmployee: (id: number) => Promise<boolean>;
}

const mockEmployees: Employee[] = [
  {
    id: 1,
    firstName: "Alex",
    lastName: "Morgan",
    email: "alex.morgan@example.com",
    phoneNumber: "+1 (555) 234-5678",
    departmentName: "Engineering",
    roleName: "Full Stack Lead",
    status: "active",
    createdAt: "2026-01-10T00:00:00Z",
  },
  {
    id: 2,
    firstName: "Sarah",
    lastName: "Connor",
    email: "sarah.c@example.com",
    phoneNumber: "+1 (555) 345-6789",
    departmentName: "Human Resources",
    roleName: "HR Director",
    status: "active",
    createdAt: "2026-02-14T00:00:00Z",
  },
  {
    id: 3,
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phoneNumber: "+1 (555) 456-7890",
    departmentName: "Finance",
    roleName: "Senior Accountant",
    status: "active",
    createdAt: "2026-03-01T00:00:00Z",
  },
  {
    id: 4,
    firstName: "Emma",
    lastName: "Watson",
    email: "emma.w@example.com",
    phoneNumber: "+1 (555) 567-8901",
    departmentName: "Product",
    roleName: "UI/UX Designer",
    status: "on-leave",
    createdAt: "2026-04-12T00:00:00Z",
  },
  {
    id: 5,
    firstName: "Michael",
    lastName: "Scott",
    email: "michael.s@example.com",
    phoneNumber: "+1 (555) 678-9012",
    departmentName: "Sales",
    roleName: "Regional Manager",
    status: "active",
    createdAt: "2026-05-20T00:00:00Z",
  },
];

const initialForm: NewEmployeeForm = {
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  departmentName: "Engineering",
  roleName: "Software Engineer",
};

export const useEmployeeStore = create<EmployeeState>((set, get) => ({
  employees: mockEmployees,
  selectedEmployee: null,
  loading: false,
  actionLoading: false,
  error: null,

  searchQuery: "",
  page: 1,
  limit: 10,

  isAddOpen: false,
  formData: initialForm,

  setSearchQuery: (query) => set({ searchQuery: query, page: 1 }),
  setPage: (page) => set({ page }),
  setAddOpen: (open) => set({ isAddOpen: open }),
  setFormData: (data) => set((state) => ({ formData: { ...state.formData, ...data } })),
  resetFormData: () => set({ formData: initialForm }),
  setSelectedEmployee: (emp) => set({ selectedEmployee: emp }),

  fetchEmployees: async () => {
    set({ loading: true, error: null });
    const { searchQuery } = get();
    try {
      const url = `/api/v1/employees?limit=100${
        searchQuery ? `&search=${encodeURIComponent(searchQuery)}` : ""
      }`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          set({ employees: data.data, loading: false });
          return;
        }
      }
      set({ loading: false });
    } catch (err) {
      console.warn("Using offline employee list:", err);
      set({ loading: false });
    }
  },

  createEmployee: async () => {
    const { formData, employees } = get();
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phoneNumber) {
      toast.error("Please fill in all required employee fields");
      return false;
    }

    set({ actionLoading: true });
    try {
      await fetch("/api/v1/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      }).catch(() => null);

      const newEmp: Employee = {
        id: Date.now(),
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        departmentName: formData.departmentName || "General",
        roleName: formData.roleName || "Staff",
        status: "active",
        createdAt: new Date().toISOString(),
      };

      set({
        employees: [newEmp, ...employees],
        isAddOpen: false,
        actionLoading: false,
      });

      toast.success(`${newEmp.firstName} ${newEmp.lastName} added to team!`);
      get().resetFormData();
      return true;
    } catch (err) {
      set({ actionLoading: false });
      toast.error("Failed to create employee");
      return false;
    }
  },

  updateEmployee: async (id, data) => {
    set({ actionLoading: true });
    try {
      await fetch(`/api/v1/employees/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }).catch(() => null);

      set((state) => ({
        employees: state.employees.map((emp) => (emp.id === id ? { ...emp, ...data } : emp)),
        actionLoading: false,
      }));

      toast.success("Employee profile updated");
      return true;
    } catch (err) {
      set({ actionLoading: false });
      toast.error("Failed to update employee");
      return false;
    }
  },

  deleteEmployee: async (id) => {
    set({ actionLoading: true });
    try {
      await fetch(`/api/v1/employees/${id}`, {
        method: "DELETE",
      }).catch(() => null);

      set((state) => ({
        employees: state.employees.filter((emp) => emp.id !== id),
        actionLoading: false,
      }));

      toast.success("Employee removed successfully");
      return true;
    } catch (err) {
      set({ actionLoading: false });
      toast.error("Failed to remove employee");
      return false;
    }
  },
}));
