import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/CtaBand";
import { VideoEmbed } from "@/components/sections/VideoEmbed";
import { Button } from "@/components/ui/Button";
import { PageIntro } from "@/components/ui/PageIntro";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => projects.find((p) => p.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = find((await params).slug);
  return { title: project?.title, description: project?.summary };
}

export default async function ProjectPage({ params }: Props) {
  const project = find((await params).slug);
  if (!project) notFound();
  return (
    <>
      <PageIntro title={project.title} text={project.summary} />
      <div className="wrap detail">
        <VideoEmbed id={project.videoId} image={project.image} title={`${project.title} walkthrough`} />
        <div>
          <p className="kind">{project.kind}</p>
          <h2>What it does</h2>
          <ul>{project.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          <h2>Useful for</h2>
          <p>{project.usefulFor}</p>
          <h2>Built with</h2>
          <p>{project.stack.join(", ")}</p>
          <div className="actions">
            {project.live && <Button href={project.live}>Open the live app</Button>}
            {project.repo && <Button href={project.repo} variant="ghost">View the code</Button>}
            <Button href="/contact" variant="ghost">Ask for something similar</Button>
          </div>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
