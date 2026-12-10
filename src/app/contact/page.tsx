import type { Metadata } from "next";
import { EmailButtons } from "@/components/sections/EmailButtons";
import { Faq } from "@/components/sections/Faq";
import { PageIntro } from "@/components/ui/PageIntro";
import { Section } from "@/components/ui/Section";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageIntro title="Start a project" text="Pick your email service and tell me what you need." />
      <div className="wrap contact page-end">
        <EmailButtons />
        <div>
          <h2>Or reach me here</h2>
          <p><a href={site.links.linkedin} target="_blank" rel="noreferrer">Message me on LinkedIn</a></p>
          <p className="muted">I work remotely, so we can talk by email or video call.</p>
        </div>
      </div>
      <Section title="Common questions" tone="tint"><Faq /></Section>
    </>
  );
}
