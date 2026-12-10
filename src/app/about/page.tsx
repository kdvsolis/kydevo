import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { StatGrid } from "@/components/sections/StatGrid";
import { VideoEmbed } from "@/components/sections/VideoEmbed";
import { Button } from "@/components/ui/Button";
import { PageIntro } from "@/components/ui/PageIntro";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <PageIntro title="About" text={`I'm ${site.person}, the independent software developer behind ${site.name}. I work remotely.`} />
      <div className="wrap detail">
        <VideoEmbed id={site.introVideoId} title="2-minute introduction" />
        <div>
          <p>I have spent more than 13 years building software, from firmware on small devices to web platforms and mobile apps.</p>
          <p>When you hire me, the person on the call is the person writing the code. Nothing gets lost between a sales team and a development team.</p>
          <div className="actions">
            <Button href={site.links.resume} variant="ghost">Read my resume</Button>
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
