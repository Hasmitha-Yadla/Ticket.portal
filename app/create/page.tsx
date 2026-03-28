import TicketForm from "@/src/components/TicketForm";

export default function CreateTicketPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold text-foreground">Create New Ticket</h1>
        <p className="text-muted-foreground">
          Submit a support request and we will get back to you as soon as possible.
        </p>
      </div>
      <div className="rounded-lg border border-border bg-card p-6">
        <TicketForm />
      </div>
    </div>
  );
}
