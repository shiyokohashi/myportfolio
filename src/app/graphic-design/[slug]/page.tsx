import { notFound } from "next/navigation";

import { CaseStudyPage } from "@/components/CaseStudyPage";
import { getCaseStudy } from "@/data/case-studies";
import { GRAPHIC_DESIGN } from "@/data/graphic-design";
import { getWorkBySlug, getWorkSlugs, getAdjacentWorks } from "@/lib/portfolio";

type GraphicDesignWorkPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getWorkSlugs(GRAPHIC_DESIGN);
}

export default async function GraphicDesignWorkPage({
  params,
}: GraphicDesignWorkPageProps) {
  const { slug } = await params;
  const work = getWorkBySlug(GRAPHIC_DESIGN, slug);

  if (!work) notFound();

  const { prev, next } = getAdjacentWorks(GRAPHIC_DESIGN, slug);
  return <CaseStudyPage study={getCaseStudy(work)} prev={prev} next={next} navBasePath="/graphic-design" />;
}
