import { EmailButtons } from "@/components/sections/EmailButtons";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { StatGrid } from "@/components/sections/StatGrid";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { audiences } from "@/data/content";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="wrap">
          <div>
            <h1>Tell me what your business needs. I'll build the software.</h1>
            <p className="lead">Web apps, mobile apps, websites and automation for founders and small businesses. You work directly with the developer from first call to launch.</p>
            <Button href="/work" variant="ghost">See my work</Button>
          </div>
          <EmailButtons />
        </div>
      </div>
      <div className="wrap"><StatGrid /></div>
      <Section title="Who I help">
        <div className="grid">
          {audiences.map((a) => <div className="audience" key={a.title}><h3>{a.title}</h3><p>{a.text}</p></div>)}
        </div>
      </Section>
      <Section title="What I can build for you" tone="tint">
        <ServiceGrid />
        <Button href="/services" variant="ghost">See what each service includes</Button>
      </Section>
      <Section title="Watch it working" intro="Every project here comes with a video walkthrough.">
        <ProjectGrid items={projects.filter((p) => p.featured)} />
        <Button href="/work" variant="ghost">See all projects</Button>
      </Section>
      <Section title="How a project runs" tone="tint"><ProcessSteps /></Section>
      <CtaBand />
    </>
  );
}
