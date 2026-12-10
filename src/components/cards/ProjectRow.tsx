import Link from "next/link";
import { ProjectCover } from "@/components/cards/ProjectCover";
import type { Project } from "@/data/projects";

export function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="row">
      <ProjectCover project={project} />
      <div>
        <p className="kind">{project.kind}</p>
        <h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3>
        <p>{project.summary}</p>
        <ul className="tags">{project.stack.slice(0, 4).map((tag) => <li key={tag}>{tag}</li>)}</ul>
      </div>
    </article>
  );
}
