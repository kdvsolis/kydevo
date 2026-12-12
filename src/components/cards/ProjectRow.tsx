import Link from "next/link";
import { ProjectCover } from "@/components/cards/ProjectCover";
import type { Project } from "@/data/projects";

export function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="row">
      <Link href={`/work/${project.slug}`} className="row-cover" tabIndex={-1} aria-hidden="true">
        <ProjectCover project={project} />
      </Link>
      <div>
        <p className="kind">{project.kind}</p>
        <h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3>
        <p>{project.summary}</p>
        <p className="muted">{project.context}</p>
        {project.stack.length > 0 && (
          <ul className="tags">{project.stack.slice(0, 4).map((tag) => <li key={tag}>{tag}</li>)}</ul>
        )}
        <div className="text-links">
          <Link href={`/work/${project.slug}`}>View project</Link>
          {project.video && <a href={project.video} target="_blank" rel="noopener noreferrer">Open on Loom</a>}
          {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Live product</a>}
          {project.repo && <a href={project.repo} target="_blank" rel="noopener noreferrer">Source code</a>}
        </div>
      </div>
    </article>
  );
}
