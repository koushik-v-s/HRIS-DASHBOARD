// Design tokens and configuration constants — single source of truth for colors and limits.
import type { LeaveStatus, LeaveType } from "./types";

export const STATUS_COLORS: Record<LeaveStatus, { bg: string; text: string; border: string }> = {
  Approved: { bg: "bg-emerald-100", text: "text-emerald-700", border: "border-emerald-200" },
  Pending:  { bg: "bg-amber-100",   text: "text-amber-700",   border: "border-amber-200" },
  Rejected: { bg: "bg-red-100",     text: "text-red-700",     border: "border-red-200" },
};

export const LEAVE_TYPE_COLORS: Record<LeaveType, string> = {
  Annual: "bg-orange-500",
  Sick:   "bg-blue-500",
  Casual: "bg-violet-500",
};

export const LEAVE_TYPE_TRACK: Record<LeaveType, string> = {
  Annual: "bg-orange-100",
  Sick:   "bg-blue-100",
  Casual: "bg-violet-100",
};

export const LEAVE_TYPE_DOT: Record<LeaveType, { normal: string; warning: string; critical: string }> = {
  Annual: { normal: "bg-emerald-500", warning: "bg-amber-500", critical: "bg-red-500" },
  Sick:   { normal: "bg-emerald-500", warning: "bg-amber-500", critical: "bg-red-500" },
  Casual: { normal: "bg-emerald-500", warning: "bg-amber-500", critical: "bg-red-500" },
};

export const MAX_REASON_LENGTH = 200;
