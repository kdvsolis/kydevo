export function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <li className="stat">
      <strong>{value}</strong>
      <span>{label}</span>
    </li>
  );
}
