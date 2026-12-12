import { StatCard } from "@/components/cards/StatCard";
import { stats } from "@/data/content";
import { site } from "@/data/site";

export function StatGrid() {
  return (
    <div className="stat-block">
      <ul className="stat-grid">
        {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
      </ul>
      <p className="stat-note">
        The 30% and 40% figures are from past client delivery, described in my{" "}
        <a href={site.links.resume} target="_blank" rel="noopener noreferrer">résumé</a>.
        They describe that work, not every project. FitRewards is live in New Zealand and Australia.
      </p>
    </div>
  );
}
