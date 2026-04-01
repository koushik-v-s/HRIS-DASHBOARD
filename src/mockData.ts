// Seed data for the leave widget — realistic Indian names and 2024 dates matching the SVG design.
import type { LeaveRequest, LeaveBalance } from "./types";

export const MOCK_REQUESTS: LeaveRequest[] = [
  {
    id: "lr-001",
    employeeName: "Ravi Kumar",
    type: "Annual",
    startDate: "2024-03-15",
    endDate: "2024-03-17",
    days: 3,
    status: "Approved",
    reason: "Family event",
  },
  {
    id: "lr-002",
    employeeName: "Ravi Kumar",
    type: "Sick",
    startDate: "2024-02-10",
    endDate: "2024-02-10",
    days: 1,
    status: "Approved",
    reason: "Flu",
  },
  {
    id: "lr-003",
    employeeName: "Ravi Kumar",
    type: "Casual",
    startDate: "2024-01-20",
    endDate: "2024-01-21",
    days: 2,
    status: "Approved",
    reason: "Personal work",
  },
  {
    id: "lr-004",
    employeeName: "Ravi Kumar",
    type: "Annual",
    startDate: "2024-04-10",
    endDate: "2024-04-14",
    days: 5,
    status: "Pending",
    reason: "Vacation",
  },
  {
    id: "lr-005",
    employeeName: "Ravi Kumar",
    type: "Annual",
    startDate: "2024-12-24",
    endDate: "2024-12-26",
    days: 3,
    status: "Approved",
    reason: "Holiday trip",
  },
];

export const MOCK_BALANCES: LeaveBalance[] = [
  { type: "Annual", used: 8, total: 20 },
  { type: "Sick", used: 2, total: 10 },
  { type: "Casual", used: 3, total: 7 },
];
