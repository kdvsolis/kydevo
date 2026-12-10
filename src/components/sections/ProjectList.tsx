import { ProjectRow } from "@/components/cards/ProjectRow";
import type { Project } from "@/data/projects";

export function ProjectList({ items }: { items: Project[] }) {
  return <div className="rows">{items.map((p) => <ProjectRow key={p.slug} project={p} />)}</div>;
}
