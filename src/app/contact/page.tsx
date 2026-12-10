import type { Metadata } from "next";
import { ContactPanel } from "@/components/sections/ContactPanel";
import { Faq } from "@/components/sections/Faq";
import { PageIntro } from "@/components/ui/PageIntro";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageIntro title="Start a project" text="Chat or email, whichever is easier for you. Tell me what you need and when." />
      <div className="wrap contact page-end"><ContactPanel /></div>
      <Section title="Common questions" tone="tint"><Faq /></Section>
    </>
  );
}
