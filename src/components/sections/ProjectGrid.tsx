import { ProjectCard } from "@/components/cards/ProjectCard";
import type { Project } from "@/data/projects";

export function ProjectGrid({ items }: { items: Project[] }) {
  return <div className="grid">{items.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>;
}
