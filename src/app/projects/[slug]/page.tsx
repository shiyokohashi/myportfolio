import type { ReactNode } from "react";
import { notFound } from "next/navigation";

import { CaseStudyPage } from "@/components/CaseStudyPage";
import { ChirpetStage } from "@/components/ChirpetStage";
import {
  METHIS_DEMO,
  METHIS_PORTFOLIO,
  MethisPortfolio,
  MethisSandbox,
} from "@/components/MethisSandbox";
import { PetPlayground } from "@/components/PetPlayground";
import { ProjectTablet, SandboxFrame } from "@/components/ProjectTablet";
import { SecretaryatLive } from "@/components/SecretaryatLive";
import { getCaseStudy } from "@/data/case-studies";
import { PROJECTS } from "@/data/projects";
import { workMetadata } from "@/lib/metadata";
import { getWorkBySlug, getWorkSlugs, getAdjacentWorks } from "@/lib/portfolio";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getWorkSlugs(PROJECTS);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return workMetadata(getWorkBySlug(PROJECTS, slug), { caseStudy: true });
}

/** Projects whose cover is something to play with, each in a tablet. */
const COVERS: Record<string, ReactNode> = {
  chirpet: (
    <ProjectTablet>
      <ChirpetStage />
    </ProjectTablet>
  ),
  "cursor-pet": (
    <ProjectTablet>
      <PetPlayground />
    </ProjectTablet>
  ),
  methis: (
    <ProjectTablet
      caption="The live sandbox. Your changes stay in your browser."
      href={METHIS_DEMO}
    >
      <MethisSandbox />
    </ProjectTablet>
  ),
  secretaryat: <SecretaryatLive />,
  tabl: (
    <ProjectTablet
      caption="The real app, running here. Drag things around the table. It's saved in your browser."
      href="/sandbox/tabl/index.html"
    >
      <SandboxFrame
        src="/sandbox/tabl/index.html"
        title="tabl: a studio table to arrange"
      />
    </ProjectTablet>
  ),
  deskkeeper: (
    <ProjectTablet
      caption="The real app, running on a pretend desktop. Skip, trash or file a few things, then undo."
      href="/sandbox/deskkeeper/index.html"
    >
      <SandboxFrame
        src="/sandbox/deskkeeper/index.html"
        title="Deskkeeper: sort a pretend desktop"
        minWidth={1000}
      />
    </ProjectTablet>
  ),
};

/** More to play with, under the write-up's overview and facts. */
const AFTER_FACTS: Record<string, ReactNode> = {
  methis: (
    <ProjectTablet
      caption="My own portfolio, mapped in Methis."
      href={METHIS_PORTFOLIO}
    >
      <MethisPortfolio />
    </ProjectTablet>
  ),
};

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const work = getWorkBySlug(PROJECTS, slug);

  if (!work) notFound();

  const { prev, next } = getAdjacentWorks(PROJECTS, slug);
  return (
    <CaseStudyPage
      study={getCaseStudy(work)}
      prev={prev}
      next={next}
      coverSlot={COVERS[slug]}
      afterFacts={AFTER_FACTS[slug]}
    />
  );
}
