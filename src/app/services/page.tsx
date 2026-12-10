import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/sections/Faq";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { PageIntro } from "@/components/ui/PageIntro";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = { title: "Services" };

export default function Services() {
  return (
    <>
      <PageIntro title="Services" text="Pick the closest match. If your problem does not fit a box, describe it anyway." />
      <div className="wrap"><ServiceGrid detailed /></div>
      <Section title="How a project runs"><ProcessSteps /></Section>
      <Section title="Common questions" tone="tint"><Faq /></Section>
      <CtaBand />
    </>
  );
}
