import type { Metadata } from "next";
import { CaseStudies } from "@/components/home/CaseStudies";
import { IntroButton, IntroCard } from "@/components/home/IntroReel";
import { StackStrip } from "@/components/home/StackStrip";
import { Walkthroughs } from "@/components/home/Walkthroughs";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { StatGrid } from "@/components/sections/StatGrid";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { audiences, industries, plainLanguage } from "@/data/content";
import { site } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Kydevo · {site.location}</p>
            <h1>Your product, <em>shipped</em> end to end.</h1>
            <p className="lead">
              I&apos;m Kyle Solis. I scope, build, and launch web products, mobile apps, AI, backends, and connected devices.
              You work with me directly, from the first call to the day it goes live, in plain language.
            </p>
            <p className="range">{industries.join(" · ")}</p>
            <div className="actions">
              <Button href="/contact">Start a project</Button>
              <IntroButton />
            </div>
            <p className="hero-note"><a href="#demos">Prefer to see the work first?</a></p>
          </div>
          <div className="intro-col">
            <IntroCard />
            <p className="intro-fallback">
              <a href={site.introVideo} target="_blank" rel="noopener noreferrer">Open the intro on Loom</a>
            </p>
          </div>
        </div>
        <div className="wrap hero-stats">
          <StatGrid />
        </div>
      </section>

      <Section
        id="services"
        eyebrow="What I build"
        title="Six ways founders hire me."
        intro="Web, mobile, AI, backend, a site that sells, or the software inside a physical product. If yours does not fit a box, describe it anyway."
        tone="tint"
      >
        <ServiceGrid />
      </Section>

      <Walkthroughs />
      <CaseStudies />

      <Section
        eyebrow="Process"
        title="How a project actually runs."
        intro="You always know what is being built, what it costs, and what you will own at the end."
        tone="plain"
      >
        <ProcessSteps />
      </Section>

      <Section
        eyebrow="Fit"
        title="Who this is for."
        intro="Founders and operators who need the product built, and a single person to talk to."
        tone="tint"
      >
        <div className="audience-grid">
          {audiences.map((audience) => (
            <article className="audience" key={audience.title}>
              <h3>{audience.title}</h3>
              <p>{audience.text}</p>
            </article>
          ))}
        </div>
        <p className="fit-note">{plainLanguage}</p>
      </Section>

      <StackStrip />
      <CtaBand />
    </>
  );
}
