// Modal form with framer-motion scaling, client-side validation, dark mode, and optimistic updates.
import { useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { LeaveType, LeaveRequest } from "./types";
import { MAX_REASON_LENGTH } from "./constants";

interface LeaveRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (req: Omit<LeaveRequest, "id" | "employeeName" | "status" | "days">) => void;
}

export default function LeaveRequestModal({ isOpen, onClose, onSubmit }: LeaveRequestModalProps) {
  const [type, setType] = useState<LeaveType>("Annual");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!startDate || !endDate) return setError("Please select both dates.");
    if (new Date(endDate) < new Date(startDate)) return setError("End date must be after start date.");
    if (!reason.trim()) return setError("Reason is required.");

    onSubmit({ type, startDate, endDate, reason });
    onClose();
    // Reset form after submit
    setTimeout(() => {
      setStartDate("");
      setEndDate("");
      setReason("");
      setType("Annual");
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm dark:bg-black/60"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-gray-800 dark:border dark:border-gray-700 dark:shadow-black/50"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Apply for Leave</h2>
              <button 
                onClick={onClose} 
                className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700 dark:hover:text-gray-300 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">Leave Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as LeaveType)}
                  className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-[14px] text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 dark:border-gray-600 dark:text-gray-100 dark:bg-gray-700/50"
                >
                  <option value="Annual">Annual</option>
                  <option value="Sick">Sick</option>
                  <option value="Casual">Casual</option>
                </select>
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-[14px] text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 dark:border-gray-600 dark:text-gray-100 dark:bg-gray-700/50 dark:[color-scheme:dark]"
                  />
                </div>
                <div className="flex-1">
                  <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-[14px] text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 dark:border-gray-600 dark:text-gray-100 dark:bg-gray-700/50 dark:[color-scheme:dark]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 flex justify-between text-[13px] font-medium text-gray-700 dark:text-gray-300">
                  Reason
                  <span className="text-gray-400 font-normal dark:text-gray-500">
                    {reason.length}/{MAX_REASON_LENGTH}
                  </span>
                </label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  maxLength={MAX_REASON_LENGTH}
                  rows={3}
                  className="w-full resize-none rounded-md border border-gray-300 bg-transparent px-3 py-2 text-[14px] text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 dark:border-gray-600 dark:text-gray-100 dark:bg-gray-700/50"
                  placeholder="Provide a brief reason..."
                />
              </div>

              {error && (
                <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-[13px] font-medium text-red-600 dark:text-red-400">
                  {error}
                </motion.p>
              )}

              <div className="mt-6 flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-md px-4 py-2 text-[13px] font-medium text-gray-700 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-orange-600 px-4 py-2 text-[13px] font-medium text-white shadow-md shadow-orange-500/20 transition hover:scale-105 hover:bg-orange-700 active:scale-95 cursor-pointer dark:shadow-none"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
