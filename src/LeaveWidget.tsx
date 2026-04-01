/**
 * Leave Request Widget Container
 * 
 * Architecture decisions:
 * - Top-level component matching the dashboard's "Widget A + Widget B" horizontal layout.
 * - State management moved here to act as a single source of truth (requests, modal open state).
 * - "Optimistic UI" approach: immediate feedback by appending a pending request to local state.
 * 
 * Future improvements:
 * - Replace local state simulation with actual API / react-query mutations.
 * - Make the days calculation strictly aware of weekends/holidays (currently a rough diff).
 */
import { useState } from "react";
import LeaveRequestList from "./LeaveRequestList";
import LeaveBalanceCard from "./LeaveBalanceCard";
import LeaveRequestModal from "./LeaveRequestModal";
import { MOCK_REQUESTS, MOCK_BALANCES } from "./mockData";
import type { LeaveRequest } from "./types";

export default function LeaveWidget() {
  const [requests, setRequests] = useState<LeaveRequest[]>(MOCK_REQUESTS);
  const [isModalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => setModalOpen(true);
  const handleCloseModal = () => setModalOpen(false);

  // Rough calculation for days duration based on MS diff. Real implementations use calendar libraries.
  const calculateDays = (start: string, end: string) => {
    const diff = new Date(end).getTime() - new Date(start).getTime();
    return Math.max(1, Math.ceil(diff / (1000 * 3600 * 24)) + 1);
  };

  const handleSubmitNewRequest = (
    req: Omit<LeaveRequest, "id" | "employeeName" | "status" | "days">
  ) => {
    const newRequest: LeaveRequest = {
      ...req,
      id: `lr-${Date.now()}`,
      employeeName: "Ravi Kumar", // Mock active user
      status: "Pending",
      days: calculateDays(req.startDate, req.endDate),
    };
    // Optimistic UI update
    setRequests((prev) => [...prev, newRequest]);
  };

  return (
    <div className="flex flex-col gap-4 lg:flex-row">
      <div className="flex-1 min-w-[60%]">
        <LeaveRequestList requests={requests} onNewRequest={handleOpenModal} />
      </div>
      <div className="w-full lg:w-[448px]">
        <LeaveBalanceCard balances={MOCK_BALANCES} />
      </div>
      <LeaveRequestModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmitNewRequest}
      />
    </div>
  );
}
