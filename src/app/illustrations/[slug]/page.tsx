import { notFound } from "next/navigation";

import { WorkDetail } from "@/components/WorkDetail";
import { ILLUSTRATIONS } from "@/data/illustrations";
import { workMetadata } from "@/lib/metadata";
import { getWorkBySlug, getWorkSlugs } from "@/lib/portfolio";

type IllustrationPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getWorkSlugs(ILLUSTRATIONS);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return workMetadata(getWorkBySlug(ILLUSTRATIONS, slug));
}

export default async function IllustrationPage({ params }: IllustrationPageProps) {
  const { slug } = await params;
  const work = getWorkBySlug(ILLUSTRATIONS, slug);

  if (!work) notFound();

  return <WorkDetail work={work} naturalImages />;
}
