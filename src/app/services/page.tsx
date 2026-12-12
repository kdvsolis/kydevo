import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/sections/Faq";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { PageIntro } from "@/components/ui/PageIntro";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Services",
  description: "Web products, mobile apps, automation and AI, APIs, business sites, and connected-device software. Scoped, built, and launched by Kyle Solis.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title="What I build."
        text="Six ways founders usually hire me. If the problem does not fit a box, describe it anyway."
      />
      <div className="wrap page-end"><ServiceGrid detailed /></div>
      <Section eyebrow="Process" title="How a project runs.">
        <ProcessSteps />
      </Section>
      <Section eyebrow="Questions" title="Before you write." tone="tint">
        <Faq />
      </Section>
      <CtaBand />
    </>
  );
}
