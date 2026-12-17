import { notFound } from "next/navigation";

import { CaseStudyPage } from "@/components/CaseStudyPage";
import { PetPlayground } from "@/components/PetPlayground";
import { getCaseStudy } from "@/data/case-studies";
import { PROJECTS } from "@/data/projects";
import { getWorkBySlug, getWorkSlugs, getAdjacentWorks } from "@/lib/portfolio";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getWorkSlugs(PROJECTS);
}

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
      coverSlot={slug === "cursor-pet" ? <PetPlayground /> : undefined}
    />
  );
}
