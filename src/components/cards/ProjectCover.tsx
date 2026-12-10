import Image from "next/image";
import type { Project } from "@/data/projects";

// Screenshot when there is one, otherwise a title cover.
export function ProjectCover({ project }: { project: Project }) {
  return (
    <div className="cover">
      {project.image ? (
        <Image src={project.image} alt={`Screenshot of ${project.title}`} width={2560} height={1600} sizes="(max-width: 820px) 100vw, 640px" />
      ) : (
        <span aria-hidden="true">{project.title}</span>
      )}
    </div>
  );
}
