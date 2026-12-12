import Link from "next/link";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <p className="kind">{project.kind}</p>
      <h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3>
      <p>{project.summary}</p>
      {project.stack.length > 0 && (
        <ul className="tags">{project.stack.slice(0, 4).map((tag) => <li key={tag}>{tag}</li>)}</ul>
      )}
    </article>
  );
}
