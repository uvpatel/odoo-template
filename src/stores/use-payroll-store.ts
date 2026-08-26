import { create } from "zustand";
import { toast } from "sonner";

export interface SalaryStructure {
  id: number;
  name: string;
  basicSalary: number;
  hra: number;
  specialAllowance: number;
  providentFund: number;
  professionalTax: number;
  netPay: number;
}

export interface Payslip {
  id: string;
  employeeId: number;
  employeeName: string;
  month: string;
  year: number;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  status: "draft" | "processed" | "paid";
  paymentDate?: string;
}

interface PayrollState {
  structures: SalaryStructure[];
  payslips: Payslip[];
  selectedPeriod: string;
  loading: boolean;
  actionLoading: boolean;
  error: string | null;

  setSelectedPeriod: (period: string) => void;
  fetchSalaryStructures: () => Promise<void>;
  fetchPayslips: () => Promise<void>;
  generatePayslip: (employeeId: number, employeeName: string) => Promise<boolean>;
  markAsPaid: (payslipId: string) => Promise<boolean>;
}

const mockStructures: SalaryStructure[] = [
  { id: 1, name: "Executive / Lead Tier", basicSalary: 8500, hra: 3400, specialAllowance: 2100, providentFund: 1020, professionalTax: 200, netPay: 12780 },
  { id: 2, name: "Senior Developer / Specialist", basicSalary: 6000, hra: 2400, specialAllowance: 1600, providentFund: 720, professionalTax: 200, netPay: 9080 },
  { id: 3, name: "Mid-level Associate", basicSalary: 4200, hra: 1680, specialAllowance: 1120, providentFund: 504, professionalTax: 200, netPay: 6296 },
  { id: 4, name: "Junior / Entry Level", basicSalary: 2800, hra: 1120, specialAllowance: 780, providentFund: 336, professionalTax: 200, netPay: 4164 },
];

const mockPayslips: Payslip[] = [
  { id: "PS-2026-08-01", employeeId: 1, employeeName: "Alex Morgan", month: "August", year: 2026, basicSalary: 8500, allowances: 5500, deductions: 1220, netSalary: 12780, status: "processed", paymentDate: "2026-08-31" },
  { id: "PS-2026-08-02", employeeId: 2, employeeName: "Sarah Connor", month: "August", year: 2026, basicSalary: 6000, allowances: 4000, deductions: 920, netSalary: 9080, status: "paid", paymentDate: "2026-08-25" },
  { id: "PS-2026-08-03", employeeId: 3, employeeName: "John Doe", month: "August", year: 2026, basicSalary: 6000, allowances: 4000, deductions: 920, netSalary: 9080, status: "paid", paymentDate: "2026-08-25" },
  { id: "PS-2026-08-04", employeeId: 4, employeeName: "Emma Watson", month: "August", year: 2026, basicSalary: 4200, allowances: 2800, deductions: 704, netSalary: 6296, status: "draft" },
  { id: "PS-2026-08-05", employeeId: 5, employeeName: "Michael Scott", month: "August", year: 2026, basicSalary: 8500, allowances: 5500, deductions: 1220, netSalary: 12780, status: "processed" },
];

export const usePayrollStore = create<PayrollState>((set, get) => ({
  structures: mockStructures,
  payslips: mockPayslips,
  selectedPeriod: "August 2026",
  loading: false,
  actionLoading: false,
  error: null,

  setSelectedPeriod: (period) => set({ selectedPeriod: period }),

  fetchSalaryStructures: async () => {
    set({ loading: true });
    // In future queries backend salary components
    set({ loading: false });
  },

  fetchPayslips: async () => {
    set({ loading: true });
    // In future queries backend payslips
    set({ loading: false });
  },

  generatePayslip: async (employeeId, employeeName) => {
    set({ actionLoading: true });
    try {
      const newSlip: Payslip = {
        id: `PS-2026-09-${Date.now().toString().slice(-4)}`,
        employeeId,
        employeeName,
        month: "September",
        year: 2026,
        basicSalary: 6000,
        allowances: 4000,
        deductions: 920,
        netSalary: 9080,
        status: "draft",
      };

      set((state) => ({
        payslips: [newSlip, ...state.payslips],
        actionLoading: false,
      }));

      toast.success(`Payslip generated for ${employeeName}`);
      return true;
    } catch {
      set({ actionLoading: false });
      toast.error("Failed to generate payslip");
      return false;
    }
  },

  markAsPaid: async (payslipId) => {
    set((state) => ({
      payslips: state.payslips.map((ps) =>
        ps.id === payslipId
          ? { ...ps, status: "paid", paymentDate: new Date().toISOString().split("T")[0] }
          : ps
      ),
    }));
    toast.success(`Payslip ${payslipId} marked as Paid`);
    return true;
  },
}));
