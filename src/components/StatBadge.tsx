interface StatBadgeProps {
  label: string;
  value: string;
}

function StatBadge({ label, value }: StatBadgeProps) {
  return (
    <div className="stat-badge">
      <span>{label}</span>
      <h2>{value}</h2>
    </div>
  );
}

export default StatBadge;