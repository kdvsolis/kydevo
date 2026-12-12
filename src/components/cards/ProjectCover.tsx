import { Poster } from "@/components/media/Poster";
import type { Project } from "@/data/projects";

export function ProjectCover({ project }: { project: Project }) {
  return <Poster project={project} alt={project.image ? `Preview of ${project.title}` : ""} />;
}
