import { notFound } from "next/navigation";

import { WorkDetail } from "@/components/WorkDetail";
import { JOURNALISM } from "@/data/journalism";
import { workMetadata } from "@/lib/metadata";
import { getWorkBySlug, getWorkSlugs } from "@/lib/portfolio";

type JournalismWorkPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getWorkSlugs(JOURNALISM);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return workMetadata(getWorkBySlug(JOURNALISM, slug));
}

export default async function JournalismWorkPage({
  params,
}: JournalismWorkPageProps) {
  const { slug } = await params;
  const work = getWorkBySlug(JOURNALISM, slug);

  if (!work) notFound();

  return <WorkDetail work={work} />;
}
