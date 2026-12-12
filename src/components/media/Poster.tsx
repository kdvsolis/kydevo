import Image from "next/image";
import type { Project } from "@/data/projects";

export function Poster({ project, alt = "", priority = false, quiet = false }: { project: Project; alt?: string; priority?: boolean; quiet?: boolean }) {
  const tone = project.tone ?? "ink";
  return (
    <div className={`poster poster-${tone}`}>
      {project.image ? (
        <Image
          className="poster-img"
          src={project.image}
          alt={alt}
          fill
          sizes="(max-width: 860px) 100vw, 720px"
          priority={priority}
        />
      ) : quiet ? (
        <span className="poster-kicker" aria-hidden="true">{project.kind}</span>
      ) : (
        <span className="poster-title" aria-hidden="true">{project.title}</span>
      )}
    </div>
  );
}
