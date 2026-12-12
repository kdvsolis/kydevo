import Link from "next/link";
import { LoomLink } from "@/components/media/LoomLink";
import { Poster } from "@/components/media/Poster";
import { walkthroughProjects, type Project } from "@/data/projects";

export function Walkthroughs() {
  return (
    <section className="section section-plain" id="demos">
      <div className="wrap">
        <div className="section-head has-intro">
          <div>
            <p className="eyebrow">Selected demos</p>
            <h2>Watch the software work.</h2>
          </div>
          <p className="lead">Recorded walkthroughs of real systems. Play one here, or open it on Loom. Nothing on this page is a mockup standing in for software.</p>
        </div>
        <div className="walk-grid">
          {walkthroughProjects.map((project) => (
            <WalkCard key={project.slug} project={project} feature={project.slug === "breathefree"} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WalkCard({ project, feature }: { project: Project; feature?: boolean }) {
  return (
    <article className={feature ? "walk-card walk-card-feature" : "walk-card"}>
      {project.video && (
        <LoomLink shareUrl={project.video} title={`${project.title} walkthrough`} className="poster-link">
          <Poster project={project} quiet />
          <span className="play-btn" aria-hidden="true"><PlayMark /> Play</span>
          <span className="sr-only">{project.title} walkthrough</span>
        </LoomLink>
      )}
      <div className="walk-body">
        <p className="kind">{project.kind}</p>
        <h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3>
        <p>{project.summary}</p>
        <div className="text-links">
          <Link href={`/work/${project.slug}`}>Project details</Link>
          {project.video && <a href={project.video} target="_blank" rel="noopener noreferrer">Open on Loom</a>}
          {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Live product</a>}
          {project.repo && <a href={project.repo} target="_blank" rel="noopener noreferrer">Source code</a>}
        </div>
      </div>
    </article>
  );
}

function PlayMark() {
  return (
    <svg width="12" height="14" viewBox="0 0 14 16" aria-hidden="true">
      <path d="M1.5 1.2v13.6L12.8 8 1.5 1.2Z" fill="currentColor" />
    </svg>
  );
}
