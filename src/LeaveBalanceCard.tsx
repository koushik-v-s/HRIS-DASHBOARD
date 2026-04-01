// Displays leave balances with color-coded progress bars and adaptive health indicators.
import type { LeaveBalance } from "./types";
import { LEAVE_TYPE_COLORS, LEAVE_TYPE_TRACK } from "./constants";

interface LeaveBalanceCardProps {
  balances: LeaveBalance[];
}

function getDotColor(remaining: number, total: number): string {
  const ratio = remaining / total;
  if (ratio < 0.25) return "bg-red-500";
  if (ratio < 0.5) return "bg-amber-500";
  return "bg-emerald-500";
}

export default function LeaveBalanceCard({ balances }: LeaveBalanceCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <h3 className="mb-4 text-[15px] font-semibold text-gray-900">
        Leave Balance
      </h3>
      <div className="space-y-5">
        {balances.map((b) => {
          const remaining = b.total - b.used;
          const pct = Math.round((remaining / b.total) * 100);
          return (
            <div key={b.type} className="space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${getDotColor(remaining, b.total)}`} />
                  <span className="text-[13px] font-medium text-gray-900">
                    {b.type}
                  </span>
                </div>
                <span className="text-[13px] text-gray-500">
                  {remaining} / {b.total} days
                </span>
              </div>
              <div className={`h-1.5 w-full rounded-full ${LEAVE_TYPE_TRACK[b.type]}`}>
                <div
                  className={`h-1.5 rounded-full transition-all ${LEAVE_TYPE_COLORS[b.type]}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
