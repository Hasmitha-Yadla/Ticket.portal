"use client";

import { useRouter } from "next/navigation";
import { useTickets } from "../context/TicketContext";
import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";

export default function TicketDetail({ ticketId }) {
  const router = useRouter();
  const { getTicketById, updateTicketStatus, deleteTicket, loading } = useTickets();
  const ticket = getTicketById(ticketId);

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Handle status change
  const handleStatusChange = (newStatus) => {
    updateTicketStatus(ticket.id, newStatus);
  };

  // Handle delete
  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this ticket?")) {
      deleteTicket(ticket.id);
      router.push("/");
    }
  };

  // Ticket not found
  if (!ticket) {
    return (
      <div className="rounded-lg border border-dashed border-border py-12 text-center">
        <p className="text-lg font-medium text-foreground">Ticket not found</p>
        <p className="mt-1 text-muted-foreground">
          The ticket you are looking for does not exist.
        </p>
        <button
          onClick={() => router.push("/")}
          className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          Back to Tickets
        </button>
      </div>
    );
  }

  const statusOptions = [
    { value: "open", label: "Open" },
    { value: "in-progress", label: "In Progress" },
    { value: "closed", label: "Closed" },
  ];

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={() => router.push("/")}
        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <span>←</span> Back to Tickets
      </button>

      {/* Ticket Header */}
      <div className="rounded-lg border border-border bg-card p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">#{ticket.id}</span>
              <StatusBadge status={ticket.status} />
              <PriorityBadge priority={ticket.priority} />
            </div>
            <h1 className="text-2xl font-semibold text-foreground">{ticket.title}</h1>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleDelete}
              disabled={loading}
              className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-2 text-sm font-medium text-destructive transition-colors hover:bg-destructive/20 disabled:opacity-50"
            >
              Delete
            </button>
          </div>
        </div>

        {/* Ticket Meta */}
        <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
          <span>
            Category: <span className="text-foreground">{ticket.category}</span>
          </span>
          <span>
            Created: <span className="text-foreground">{formatDate(ticket.createdAt)}</span>
          </span>
          <span>
            Updated: <span className="text-foreground">{formatDate(ticket.updatedAt)}</span>
          </span>
        </div>
      </div>

      {/* Ticket Description */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-muted-foreground">
          Description
        </h2>
        <p className="whitespace-pre-wrap text-foreground">{ticket.description}</p>
      </div>

      {/* Status Update */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="mb-4 text-sm font-medium uppercase tracking-wide text-muted-foreground">
          Update Status
        </h2>
        <div className="flex flex-wrap gap-2">
          {statusOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => handleStatusChange(option.value)}
              disabled={loading || ticket.status === option.value}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                ticket.status === option.value
                  ? "bg-primary text-primary-foreground"
                  : "border border-input bg-background text-foreground hover:bg-accent disabled:opacity-50"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
