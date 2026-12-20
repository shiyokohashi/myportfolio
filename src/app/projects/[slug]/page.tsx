import type { ReactNode } from "react";
import { notFound } from "next/navigation";

import { CaseStudyPage } from "@/components/CaseStudyPage";
import { ChirpetStage } from "@/components/ChirpetStage";
import { MethisSandbox } from "@/components/MethisSandbox";
import { PetPlayground } from "@/components/PetPlayground";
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

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return workMetadata(getWorkBySlug(PROJECTS, slug), { caseStudy: true });
}

/** Projects whose cover is something to play with. */
const COVERS: Record<string, ReactNode> = {
  chirpet: <ChirpetStage />,
  "cursor-pet": <PetPlayground />,
  methis: <MethisSandbox />,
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
    />
  );
}
