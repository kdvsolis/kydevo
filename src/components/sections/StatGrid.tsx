import { StatCard } from "@/components/cards/StatCard";
import { stats } from "@/data/content";

export function StatGrid() {
  return <ul className="stat-grid">{stats.map((s) => <StatCard key={s.label} {...s} />)}</ul>;
}
