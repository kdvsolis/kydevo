import Link from "next/link";
import { namedProjects } from "@/data/projects";

export function CaseStudies() {
  return (
    <section className="section section-tint" id="named-work">
      <div className="wrap">
        <div className="section-head has-intro">
          <div>
            <p className="eyebrow">In production</p>
            <h2>Work that can be named.</h2>
          </div>
          <p className="lead">
            A lot of client delivery stays inside private systems. FitRewards and the Virbac Japan store are live products I can point to.{" "}
            <Link href="/work/breathefree">BreatheFree</Link>, the quit-smoking companion, is in the walkthroughs above.
          </p>
        </div>
        <div className="cases">
          {namedProjects.map((project, index) => (
            <article className="case" key={project.slug}>
              <div className="case-top">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{project.context}</span>
              </div>
              <h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3>
              <p className="case-result">{project.result}</p>
              <div className="case-grid">
                <div>
                  <h4>The job</h4>
                  <p>{project.job}</p>
                </div>
                <div>
                  <h4>What it is for</h4>
                  <p>{project.usefulFor}</p>
                </div>
              </div>
              {project.stack.length > 0 && (
                <ul className="tags">{project.stack.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              )}
              <div className="text-links">
                <Link href={`/work/${project.slug}`}>Project details</Link>
                {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Visit {project.live.replace(/^https?:\/\//, "")}</a>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
