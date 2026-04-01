// Domain types for the Leave Management module of the HRIS dashboard.

export type LeaveType = "Annual" | "Sick" | "Casual";

export type LeaveStatus = "Approved" | "Pending" | "Rejected";

export interface LeaveRequest {
  id: string;
  employeeName: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  days: number;
  status: LeaveStatus;
  reason: string;
}

export interface LeaveBalance {
  type: LeaveType;
  used: number;
  total: number;
}
