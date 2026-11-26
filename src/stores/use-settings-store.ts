import { create } from "zustand";
import { toast } from "sonner";

export interface SettingsState {
  // General Organization
  companyName: string;
  companyEmail: string;
  timezone: string;
  currency: string;
  dateFormat: string;
  fiscalYearStart: string;

  // Attendance Policy
  officeStartTime: string;
  officeEndTime: string;
  gracePeriodMinutes: number;
  halfDayHours: number;
  autoCheckOut: boolean;
  geofencing: boolean;

  // Leave Policy
  annualLeaveQuota: number;
  sickLeaveQuota: number;
  casualLeaveQuota: number;
  maxConsecutiveDays: number;
  allowHalfDayLeave: boolean;
  probationLeaveAllowed: boolean;

  // Notifications & Schedule
  dailyAttendanceDigest: boolean;
  leaveRequestAlerts: boolean;
  latePunchAlerts: boolean;
  payrollReminders: boolean;
  workDaysMode: string;

  loading: boolean;

  // Actions
  setField: <K extends keyof SettingsState>(field: K, value: SettingsState[K]) => void;
  updateFields: (fields: Partial<SettingsState>) => void;
  saveSettings: () => Promise<boolean>;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  companyName: "Dayflow HRMS Inc.",
  companyEmail: "admin@dayflow.internal",
  timezone: "Asia/Kolkata",
  currency: "INR (₹)",
  dateFormat: "DD/MM/YYYY",
  fiscalYearStart: "April",

  officeStartTime: "09:00",
  officeEndTime: "18:00",
  gracePeriodMinutes: 15,
  halfDayHours: 4.5,
  autoCheckOut: true,
  geofencing: false,

  annualLeaveQuota: 18,
  sickLeaveQuota: 10,
  casualLeaveQuota: 7,
  maxConsecutiveDays: 14,
  allowHalfDayLeave: true,
  probationLeaveAllowed: false,

  dailyAttendanceDigest: true,
  leaveRequestAlerts: true,
  latePunchAlerts: true,
  payrollReminders: true,
  workDaysMode: "5days",

  loading: false,

  setField: (field, value) =>
    set({ [field]: value } as Pick<SettingsState, typeof field>),
  updateFields: (fields) => set(fields),

  saveSettings: async () => {
    set({ loading: true });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      set({ loading: false });
      toast.success("HRMS settings updated successfully!");
      return true;
    } catch {
      set({ loading: false });
      toast.error("Failed to save settings");
      return false;
    }
  },
}));
