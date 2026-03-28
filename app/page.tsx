import TicketList from "@/src/components/TicketList";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold text-foreground">Support Tickets</h1>
        <p className="text-muted-foreground">
          View and manage all your support requests in one place.
        </p>
      </div>
      <TicketList />
    </div>
  );
}
