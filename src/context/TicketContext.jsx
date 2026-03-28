"use client";

import { createContext, useContext, useState, useCallback } from "react";

// Initial sample tickets
const initialTickets = [
  {
    id: 1,
    title: "Cannot login to my account",
    description: "I am getting an error when trying to login with my email.",
    status: "open",
    priority: "high",
    category: "Account",
    createdAt: "2026-03-25T10:30:00",
    updatedAt: "2026-03-25T10:30:00",
  },
  {
    id: 2,
    title: "Payment failed",
    description: "My payment was declined but the amount was deducted.",
    status: "in-progress",
    priority: "high",
    category: "Billing",
    createdAt: "2026-03-24T14:20:00",
    updatedAt: "2026-03-26T09:15:00",
  },
  {
    id: 3,
    title: "Feature request: Dark mode",
    description: "Would love to have a dark mode option in the app.",
    status: "closed",
    priority: "low",
    category: "Feature",
    createdAt: "2026-03-20T08:00:00",
    updatedAt: "2026-03-22T16:45:00",
  },
  {
    id: 4,
    title: "App crashes on startup",
    description: "The mobile app crashes immediately after opening.",
    status: "open",
    priority: "medium",
    category: "Technical",
    createdAt: "2026-03-27T11:00:00",
    updatedAt: "2026-03-27T11:00:00",
  },
];

const TicketContext = createContext(null);

export function TicketProvider({ children }) {
  const [tickets, setTickets] = useState(initialTickets);
  const [loading, setLoading] = useState(false);

  // Create a new ticket
  const createTicket = useCallback((ticketData) => {
    setLoading(true);
    // Simulate async operation
    setTimeout(() => {
      const newTicket = {
        ...ticketData,
        id: Date.now(),
        status: "open",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setTickets((prev) => [newTicket, ...prev]);
      setLoading(false);
    }, 500);
  }, []);

  // Update ticket status
  const updateTicketStatus = useCallback((id, newStatus) => {
    setLoading(true);
    setTimeout(() => {
      setTickets((prev) =>
        prev.map((ticket) =>
          ticket.id === id
            ? { ...ticket, status: newStatus, updatedAt: new Date().toISOString() }
            : ticket
        )
      );
      setLoading(false);
    }, 300);
  }, []);

  // Delete a ticket
  const deleteTicket = useCallback((id) => {
    setLoading(true);
    setTimeout(() => {
      setTickets((prev) => prev.filter((ticket) => ticket.id !== id));
      setLoading(false);
    }, 300);
  }, []);

  // Get ticket by ID
  const getTicketById = useCallback(
    (id) => {
      return tickets.find((ticket) => ticket.id === parseInt(id));
    },
    [tickets]
  );

  const value = {
    tickets,
    loading,
    createTicket,
    updateTicketStatus,
    deleteTicket,
    getTicketById,
  };

  return <TicketContext.Provider value={value}>{children}</TicketContext.Provider>;
}

export function useTickets() {
  const context = useContext(TicketContext);
  if (!context) {
    throw new Error("useTickets must be used within a TicketProvider");
  }
  return context;
}
