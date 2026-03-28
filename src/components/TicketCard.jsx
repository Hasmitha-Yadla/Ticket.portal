"use client";

import Link from "next/link";
import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";

export default function TicketCard({ ticket }) {
  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <Link href={`/ticket/${ticket.id}`}>
      <article className="group rounded-lg border border-border bg-card p-4 transition-all hover:border-foreground/20 hover:shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-base font-medium text-foreground group-hover:text-primary">
              {ticket.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
              {ticket.description}
            </p>
          </div>
          <div className="flex flex-shrink-0 flex-col items-end gap-2">
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="rounded bg-secondary px-2 py-0.5">{ticket.category}</span>
          <span>#{ticket.id}</span>
          <span>Created {formatDate(ticket.createdAt)}</span>
        </div>
      </article>
    </Link>
  );
}
