// Displays leave balances with framer-motion progress bars and dark mode styling.
import { motion } from "framer-motion";
import type { LeaveBalance } from "./types";
import { LEAVE_TYPE_COLORS, LEAVE_TYPE_TRACK } from "./constants";

interface LeaveBalanceCardProps {
  balances: LeaveBalance[];
}

function getDotColor(remaining: number, total: number): string {
  const ratio = remaining / total;
  if (ratio < 0.25) return "bg-red-500 shadow-red-500/50";
  if (ratio < 0.5) return "bg-amber-500 shadow-amber-500/50";
  return "bg-emerald-500 shadow-emerald-500/50";
}

export default function LeaveBalanceCard({ balances }: LeaveBalanceCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:shadow-md dark:border-gray-800 dark:bg-gray-800/80 dark:shadow-none">
      <h3 className="mb-4 text-[15px] font-semibold text-gray-900 dark:text-gray-100">
        Leave Balance
      </h3>
      <div className="space-y-5">
        {balances.map((b, i) => {
          const remaining = b.total - b.used;
          const pct = Math.round((remaining / b.total) * 100);
          
          return (
            <div key={b.type} className="space-y-1.5 group">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full shadow-sm ${getDotColor(remaining, b.total)}`} />
                  <span className="text-[13px] font-medium text-gray-900 transition-colors group-hover:text-amber-600 dark:text-gray-200 dark:group-hover:text-amber-400">
                    {b.type}
                  </span>
                </div>
                <span className="text-[13px] text-gray-500 dark:text-gray-400">
                  {remaining} / {b.total} days
                </span>
              </div>
              <div className={`h-1.5 w-full overflow-hidden rounded-full dark:bg-gray-700/50 ${LEAVE_TYPE_TRACK[b.type]}`}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1, delay: i * 0.2, ease: "easeOut" }}
                  className={`h-1.5 rounded-full ${LEAVE_TYPE_COLORS[b.type]}`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
