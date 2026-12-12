import type { Metadata } from "next";
import { ContactPanel } from "@/components/sections/ContactPanel";
import { Faq } from "@/components/sections/Faq";
import { PageIntro } from "@/components/ui/PageIntro";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with Kyle Solis. WhatsApp, Viber, or email. The first conversation is free.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Tell me what you need shipped."
        text="The first conversation is free. WhatsApp and Viber are fastest. Email works if you would rather write the problem down."
      />
      <div className="wrap contact page-end"><ContactPanel /></div>
      <Section eyebrow="Questions" title="Before you write." tone="tint"><Faq /></Section>
    </>
  );
}
