export default function PriorityBadge({ priority }) {
  const priorityStyles = {
    low: "bg-muted text-muted-foreground",
    medium: "bg-warning/15 text-warning-foreground dark:text-warning",
    high: "bg-destructive/15 text-destructive",
  };

  const priorityLabels = {
    low: "Low",
    medium: "Medium",
    high: "High",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${priorityStyles[priority]}`}
    >
      {priorityLabels[priority]}
    </span>
  );
}
