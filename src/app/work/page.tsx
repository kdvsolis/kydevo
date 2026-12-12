import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProjectList } from "@/components/sections/ProjectList";
import { PageIntro } from "@/components/ui/PageIntro";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Walkthroughs of working software by Kyle Solis: BreatheFree, an AI triage pipeline, transaction automation, FuelRoute, PPA Tetris, FitRewards, and Virbac Japan.",
  alternates: { canonical: "/work" },
};

export default function Work() {
  return (
    <>
      <PageIntro
        eyebrow="Work"
        title="Software you can watch."
        text="Walkthroughs of working systems, plus the named products in production. Private client work stays private. What is here is real."
      />
      <div className="wrap page-end">
        <ProjectList items={projects.filter((project) => project.listed !== false)} />
      </div>
      <CtaBand />
    </>
  );
}
