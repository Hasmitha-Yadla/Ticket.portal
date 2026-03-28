import TicketDetail from "@/src/components/TicketDetail";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function TicketPage({ params }: PageProps) {
  const { id } = await params;
  
  return <TicketDetail ticketId={id} />;
}
