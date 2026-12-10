import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { PageIntro } from "@/components/ui/PageIntro";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Work" };

export default function Work() {
  return (
    <>
      <PageIntro title="Work" text="Client work, automations and demo builds, each with a video walkthrough." />
      <div className="wrap page-end"><ProjectGrid items={projects} /></div>
      <CtaBand />
    </>
  );
}
