/**
 * Leave Request Widget Container
 * 
 * Architecture decisions:
 * - Top-level component matching the dashboard layout.
 * - State management moved here to act as a single source of truth.
 * - Optimistic UI updates with react-hot-toast notifications.
 * - Accurate business days calculation using date-fns.
 */
import { useState } from "react";
import toast from "react-hot-toast";
import { differenceInBusinessDays, parseISO } from "date-fns";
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

  const calculateDays = (start: string, end: string) => {
    // Adding 1 because differenceInBusinessDays doesn't count the start threshold fully
    const bizDays = differenceInBusinessDays(parseISO(end), parseISO(start)) + 1;
    return Math.max(1, bizDays);
  };

  const handleSubmitNewRequest = (
    req: Omit<LeaveRequest, "id" | "employeeName" | "status" | "days">
  ) => {
    const bizDays = calculateDays(req.startDate, req.endDate);
    
    const newRequest: LeaveRequest = {
      ...req,
      id: `lr-${Date.now()}`,
      employeeName: "Ravi Kumar", // Mock active user
      status: "Pending",
      days: bizDays,
    };
    
    // Optimistic UI update
    setRequests((prev) => [...prev, newRequest]);
    
    // Success Toast
    toast.success(`Leave request for ${bizDays} day(s) submitted successfully!`);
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
