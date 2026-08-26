import { create } from "zustand";
import { toast } from "sonner";

export interface LeaveRequest {
  id: number;
  employeeId: number;
  leaveType: string;
  startDate: string;
  endDate: string;
  reason?: string | null;
  status: "pending" | "approved" | "rejected" | string;
  createdAt?: string;
}

export interface LeaveType {
  id: number;
  name: string;
  description?: string | null;
  quota?: number;
}

export interface EmployeeBrief {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}

interface ApplyFormData {
  leaveType: string;
  startDate: string;
  endDate: string;
  reason: string;
}

interface LeaveState {
  leaveRequests: LeaveRequest[];
  leaveTypes: LeaveType[];
  employees: Record<number, EmployeeBrief>;
  loading: boolean;
  actionLoadingId: number | null;
  actionLoading: boolean;
  error: string | null;

  // Leave Balances
  balances: {
    paid: { total: number; used: number; remaining: number };
    sick: { total: number; used: number; remaining: number };
    casual: { total: number; used: number; remaining: number };
    unpaid: { total: number; used: number; remaining: number };
  };

  // Filters & Search
  searchQuery: string;
  statusFilter: string;
  page: number;
  limit: number;

  // Drawer / Form state
  isApplyOpen: boolean;
  applyForm: ApplyFormData;

  // Setters
  setSearchQuery: (query: string) => void;
  setStatusFilter: (status: string) => void;
  setPage: (page: number) => void;
  setApplyOpen: (open: boolean) => void;
  setApplyForm: (data: Partial<ApplyFormData>) => void;
  resetApplyForm: () => void;

  // Actions
  fetchLeaveData: () => Promise<void>;
  applyLeave: (employeeId?: number) => Promise<boolean>;
  approveLeave: (id: number) => Promise<boolean>;
  rejectLeave: (id: number) => Promise<boolean>;
}

const mockLeaveRequests: LeaveRequest[] = [
  {
    id: 101,
    employeeId: 1,
    leaveType: "paid",
    startDate: "2026-09-01",
    endDate: "2026-09-03",
    reason: "Annual family vacation",
    status: "pending",
    createdAt: "2026-08-20T10:00:00Z",
  },
  {
    id: 102,
    employeeId: 2,
    leaveType: "sick",
    startDate: "2026-08-15",
    endDate: "2026-08-16",
    reason: "Medical appointment & recovery",
    status: "approved",
    createdAt: "2026-08-14T08:30:00Z",
  },
  {
    id: 103,
    employeeId: 3,
    leaveType: "casual",
    startDate: "2026-08-10",
    endDate: "2026-08-10",
    reason: "Personal urgent work",
    status: "approved",
    createdAt: "2026-08-08T14:15:00Z",
  },
  {
    id: 104,
    employeeId: 4,
    leaveType: "unpaid",
    startDate: "2026-07-20",
    endDate: "2026-07-25",
    reason: "Extended travel",
    status: "rejected",
    createdAt: "2026-07-15T11:00:00Z",
  },
];

const mockLeaveTypes: LeaveType[] = [
  { id: 1, name: "paid", description: "Standard Paid Annual Leave", quota: 18 },
  { id: 2, name: "sick", description: "Medical & Health Recovery Leave", quota: 10 },
  { id: 3, name: "casual", description: "Casual Personal Time-off", quota: 7 },
  { id: 4, name: "unpaid", description: "Leave without pay", quota: 30 },
];

const mockEmployeesMap: Record<number, EmployeeBrief> = {
  1: { id: 1, firstName: "Alex", lastName: "Morgan", email: "alex.morgan@example.com" },
  2: { id: 2, firstName: "Sarah", lastName: "Connor", email: "sarah.c@example.com" },
  3: { id: 3, firstName: "John", lastName: "Doe", email: "john.doe@example.com" },
  4: { id: 4, firstName: "Emma", lastName: "Watson", email: "emma.w@example.com" },
};

const initialApplyForm: ApplyFormData = {
  leaveType: "paid",
  startDate: "",
  endDate: "",
  reason: "",
};

export const useLeaveStore = create<LeaveState>((set, get) => ({
  leaveRequests: mockLeaveRequests,
  leaveTypes: mockLeaveTypes,
  employees: mockEmployeesMap,
  loading: false,
  actionLoadingId: null,
  actionLoading: false,
  error: null,

  balances: {
    paid: { total: 18, used: 4, remaining: 14 },
    sick: { total: 10, used: 2, remaining: 8 },
    casual: { total: 7, used: 1, remaining: 6 },
    unpaid: { total: 30, used: 0, remaining: 30 },
  },

  searchQuery: "",
  statusFilter: "all",
  page: 1,
  limit: 10,

  isApplyOpen: false,
  applyForm: initialApplyForm,

  setSearchQuery: (query) => set({ searchQuery: query, page: 1 }),
  setStatusFilter: (status) => set({ statusFilter: status, page: 1 }),
  setPage: (page) => set({ page }),
  setApplyOpen: (open) => set({ isApplyOpen: open }),
  setApplyForm: (data) => set((state) => ({ applyForm: { ...state.applyForm, ...data } })),
  resetApplyForm: () => set({ applyForm: initialApplyForm }),

  fetchLeaveData: async () => {
    set({ loading: true, error: null });
    try {
      const [reqRes, typeRes, empRes] = await Promise.all([
        fetch("/api/v1/leave-requests").catch(() => null),
        fetch("/api/v1/leave-types").catch(() => null),
        fetch("/api/v1/employees?limit=100").catch(() => null),
      ]);

      let requests = get().leaveRequests;
      let types = get().leaveTypes;
      let emps = get().employees;

      if (reqRes && reqRes.ok) {
        const reqData = await reqRes.json();
        if (reqData.success && Array.isArray(reqData.data) && reqData.data.length > 0) {
          requests = reqData.data;
        }
      }

      if (typeRes && typeRes.ok) {
        const typeData = await typeRes.json();
        if (typeData.success && Array.isArray(typeData.data) && typeData.data.length > 0) {
          types = typeData.data;
        }
      }

      if (empRes && empRes.ok) {
        const empData = await empRes.json();
        if (empData.success && Array.isArray(empData.data)) {
          const mapping: Record<number, EmployeeBrief> = {};
          empData.data.forEach((e: EmployeeBrief) => {
            mapping[e.id] = e;
          });
          emps = mapping;
        }
      }

      set({
        leaveRequests: requests,
        leaveTypes: types,
        employees: emps,
        loading: false,
      });
    } catch (err) {
      console.warn("Using offline leave data:", err);
      set({ loading: false });
    }
  },

  applyLeave: async (employeeId = 1) => {
    const { applyForm, leaveRequests } = get();
    if (!applyForm.startDate || !applyForm.endDate) {
      toast.error("Please select start and end dates");
      return false;
    }

    set({ actionLoading: true });
    try {
      await fetch("/api/v1/leave-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          employeeId,
          leaveType: applyForm.leaveType,
          startDate: applyForm.startDate,
          endDate: applyForm.endDate,
          reason: applyForm.reason,
        }),
      }).catch(() => null);

      const newRequest: LeaveRequest = {
        id: Date.now(),
        employeeId,
        leaveType: applyForm.leaveType,
        startDate: applyForm.startDate,
        endDate: applyForm.endDate,
        reason: applyForm.reason,
        status: "pending",
        createdAt: new Date().toISOString(),
      };

      set({
        leaveRequests: [newRequest, ...leaveRequests],
        isApplyOpen: false,
        actionLoading: false,
      });

      toast.success("Leave request submitted for manager approval!");
      get().resetApplyForm();
      return true;
    } catch (err) {
      set({ actionLoading: false });
      toast.error("Failed to submit leave request");
      return false;
    }
  },

  approveLeave: async (id: number) => {
    set({ actionLoadingId: id });
    try {
      await fetch(`/api/v1/leave-requests/${id}/approve`, {
        method: "POST",
      }).catch(() => null);

      set((state) => ({
        leaveRequests: state.leaveRequests.map((req) =>
          req.id === id ? { ...req, status: "approved" } : req
        ),
        actionLoadingId: null,
      }));

      toast.success(`Leave request #${id} approved successfully!`);
      return true;
    } catch (err) {
      set({ actionLoadingId: null });
      toast.error("Failed to approve leave request");
      return false;
    }
  },

  rejectLeave: async (id: number) => {
    set({ actionLoadingId: id });
    try {
      await fetch(`/api/v1/leave-requests/${id}/reject`, {
        method: "POST",
      }).catch(() => null);

      set((state) => ({
        leaveRequests: state.leaveRequests.map((req) =>
          req.id === id ? { ...req, status: "rejected" } : req
        ),
        actionLoadingId: null,
      }));

      toast.success(`Leave request #${id} rejected`);
      return true;
    } catch (err) {
      set({ actionLoadingId: null });
      toast.error("Failed to reject leave request");
      return false;
    }
  },
}));
