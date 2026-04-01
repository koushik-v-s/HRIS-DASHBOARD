// Sortable leave request table with framer-motion animations, empty states, and dark mode.
import { motion } from "framer-motion";
import { Coffee } from "lucide-react";
import type { LeaveRequest } from "./types";
import { STATUS_COLORS } from "./constants";

interface LeaveRequestListProps {
  requests: LeaveRequest[];
  onNewRequest: () => void;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", { month: "short", day: "numeric" });
}

function formatRange(start: string, end: string): string {
  if (start === end) return formatDate(start);
  return `${formatDate(start)} – ${formatDate(end)}`;
}

const listVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const rowVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function LeaveRequestList({ requests, onNewRequest }: LeaveRequestListProps) {
  const sorted = [...requests].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  );

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:shadow-md dark:border-gray-800 dark:bg-gray-800/80 dark:shadow-none min-h-[320px] flex flex-col">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-[15px] font-semibold text-gray-900 dark:text-gray-100">My Leave Requests</h3>
        <button
          onClick={onNewRequest}
          className="cursor-pointer rounded-md bg-orange-600 px-4 py-1.5 text-xs font-semibold text-white shadow-md shadow-orange-500/20 transition-all hover:scale-105 hover:bg-orange-700 active:scale-95 dark:shadow-none"
        >
          Apply for Leave
        </button>
      </div>

      {sorted.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-gray-200 bg-gray-50/50 p-8 dark:border-gray-700/50 dark:bg-gray-800/30"
        >
          <div className="mb-3 rounded-full bg-orange-100 p-3 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400">
            <Coffee size={24} />
          </div>
          <p className="mb-1 text-[14px] font-medium text-gray-900 dark:text-gray-200">No leave requests yet</p>
          <p className="text-[13px] text-gray-500 dark:text-gray-400">Your schedule is entirely clear!</p>
        </motion.div>
      ) : (
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-gray-100 text-[11px] font-semibold tracking-wide text-gray-400 uppercase dark:border-gray-700/50 dark:text-gray-500">
                <th className="pb-2 pr-4">Date Range</th>
                <th className="pb-2 pr-4">Type</th>
                <th className="pb-2 pr-4">Days</th>
                <th className="pb-2 pr-4">Status</th>
                <th className="pb-2">Reason</th>
              </tr>
            </thead>
            <motion.tbody
              variants={listVariants}
              initial="hidden"
              animate="show"
            >
              {sorted.map((r) => {
                const sc = STATUS_COLORS[r.status];
                return (
                  <motion.tr 
                    variants={rowVariants}
                    key={r.id} 
                    className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors dark:border-gray-700/30 dark:hover:bg-gray-800"
                  >
                    <td className="py-2.5 pr-4 font-medium text-gray-900 dark:text-gray-200">{formatRange(r.startDate, r.endDate)}</td>
                    <td className="py-2.5 pr-4 text-gray-500 dark:text-gray-400">{r.type}</td>
                    <td className="py-2.5 pr-4 text-gray-500 dark:text-gray-400">{r.days}d</td>
                    <td className="py-2.5 pr-4">
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${sc.bg} ${sc.text}`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="py-2.5 text-gray-500 dark:text-gray-400 truncate max-w-[200px]">{r.reason}</td>
                  </motion.tr>
                );
              })}
            </motion.tbody>
          </table>
        </div>
      )}
    </div>
  );
}
