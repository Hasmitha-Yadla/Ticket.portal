export default function StatusBadge({ status }) {
  const statusStyles = {
    open: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
    "in-progress": "bg-warning/15 text-warning-foreground dark:text-warning",
    closed: "bg-success/15 text-success dark:text-success",
  };

  const statusLabels = {
    open: "Open",
    "in-progress": "In Progress",
    closed: "Closed",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}
