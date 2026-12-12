import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { StatGrid } from "@/components/sections/StatGrid";
import { VideoEmbed } from "@/components/sections/VideoEmbed";
import { Button } from "@/components/ui/Button";
import { PageIntro } from "@/components/ui/PageIntro";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "Kyle Dominic V. Solis is a senior engineer in Alicante with 13+ years shipping web, mobile, backend, AI, and embedded products for international clients.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <PageIntro
        eyebrow="About"
        title="The person on the call is the person who builds it."
        text={`I'm ${site.person}. ${site.name} is how founders hire me to take a product from the first conversation to production.`}
      />
      <div className="wrap detail">
        <VideoEmbed shareUrl={site.introVideo} title="2-minute introduction" label="Play the intro" />
        <div className="detail-copy">
          <p>I&apos;m {site.fullName}, a {site.role.toLowerCase()} based in {site.location}. I work remotely with international clients.</p>
          <p>For 13 years the shape of the work has been the same: understand what the business needs, design the system, build it, and put it in production. That has meant web platforms, mobile apps, APIs, and firmware on real devices.</p>
          <p>A lot of that work sits inside client systems I cannot put a public logo on. The walkthroughs are there so you can watch working software instead of taking my word for it. Where a product can be named, it is named: FitRewards, the Virbac Japan store, and BreatheFree.</p>
          <p>You do not need to be technical. I work in English and Filipino.</p>
          <p>The thirteen years include senior product work at Virtue Vision, client delivery across retail, aviation, e-commerce, and logistics, technical management of firmware and companion apps, and an earlier stretch at Nokia. The résumé has the dates.</p>
          <div className="actions">
            <Button href={site.links.resume} variant="ghost">Read my résumé</Button>
            <Button href={site.links.github} variant="ghost">GitHub</Button>
            <Button href={site.links.linkedin} variant="ghost">LinkedIn</Button>
          </div>
        </div>
      </div>
      <div className="wrap page-end"><StatGrid /></div>
      <CtaBand />
    </>
  );
}
