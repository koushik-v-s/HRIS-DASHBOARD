// Sortable leave request table with status pill badges and an apply-for-leave action button.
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

export default function LeaveRequestList({ requests, onNewRequest }: LeaveRequestListProps) {
  const sorted = [...requests].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  );

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-[15px] font-semibold text-gray-900">My Leave Requests</h3>
        <button
          onClick={onNewRequest}
          className="cursor-pointer rounded-md bg-orange-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-orange-700"
        >
          Apply for Leave
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[13px]">
          <thead>
            <tr className="border-b border-gray-100 text-[11px] font-semibold tracking-wide text-gray-400 uppercase">
              <th className="pb-2 pr-4">Date Range</th>
              <th className="pb-2 pr-4">Type</th>
              <th className="pb-2 pr-4">Days</th>
              <th className="pb-2 pr-4">Status</th>
              <th className="pb-2">Reason</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((r) => {
              const sc = STATUS_COLORS[r.status];
              return (
                <tr key={r.id} className="border-b border-gray-50 last:border-0">
                  <td className="py-2.5 pr-4 font-medium text-gray-900">{formatRange(r.startDate, r.endDate)}</td>
                  <td className="py-2.5 pr-4 text-gray-500">{r.type}</td>
                  <td className="py-2.5 pr-4 text-gray-500">{r.days}d</td>
                  <td className="py-2.5 pr-4">
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${sc.bg} ${sc.text}`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="py-2.5 text-gray-500">{r.reason}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
