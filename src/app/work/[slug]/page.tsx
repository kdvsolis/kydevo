import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/CtaBand";
import { VideoEmbed } from "@/components/sections/VideoEmbed";
import { Poster } from "@/components/media/Poster";
import { Button } from "@/components/ui/Button";
import { PageIntro } from "@/components/ui/PageIntro";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => projects.find((project) => project.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = find((await params).slug);
  if (!project) return { title: "Work" };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: project.title, description: project.summary },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = find((await params).slug);
  if (!project) notFound();
  return (
    <>
      <PageIntro eyebrow={project.kind} title={project.title} text={project.summary} />
      <div className="wrap detail">
        <div>
          {project.video ? (
            <VideoEmbed shareUrl={project.video} image={project.image} title={`${project.title} walkthrough`} />
          ) : (
            <Poster project={project} alt={project.image ? `Preview of ${project.title}` : ""} />
          )}
        </div>
        <div className="detail-copy">
          <p className="kind">{project.context}</p>
          <h2>The job</h2>
          <p>{project.job}</p>
          <h2>The result</h2>
          <p>{project.result}</p>
          {project.highlights.length > 0 && (
            <>
              <h2>In practice</h2>
              <ul className="ticks">{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
            </>
          )}
          <h2>Useful if you are building</h2>
          <p>{project.usefulFor}</p>
          {project.stack.length > 0 && (
            <>
              <h2>Built with</h2>
              <ul className="tags">{project.stack.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            </>
          )}
          <div className="actions">
            {project.live && <Button href={project.live}>Open the live product</Button>}
            {project.repo && <Button href={project.repo} variant="ghost">View the code</Button>}
            {project.video && <Button href={project.video} variant="ghost">Open the walkthrough on Loom</Button>}
            <Button href="/contact" variant={project.live ? "ghost" : "primary"}>Ask for something similar</Button>
          </div>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
