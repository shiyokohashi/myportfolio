import type { Metadata } from "next";

import { getCaseStudy } from "@/data/case-studies";
import type { PortfolioWork } from "@/types/portfolio";

/** The picture used when a page has none of its own: the top of the homepage. */
export const DEFAULT_SHARE_IMAGE = "/og.png";

const isPicture = (src?: string) => !!src && /\.(png|jpe?g|webp|gif|avif)$/i.test(src);

/** The tab title, description and link preview for one piece of work. */
export function workMetadata(work: PortfolioWork | undefined, { caseStudy = false } = {}): Metadata {
  if (!work) return {};

  let image: string | undefined;
  if (caseStudy) {
    const cover = getCaseStudy(work).hero.cover;
    image = [cover.video ? cover.poster : cover.src].find(isPicture);
  }
  image ??= [work.thumbnail, ...(work.images ?? [])].find(isPicture) ?? DEFAULT_SHARE_IMAGE;

  return {
    title: work.title,
    description: work.summary,
    openGraph: { title: work.title, description: work.summary, images: [image] },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

/** The tab title and link preview for a listing page. */
export function sectionMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    // A page's openGraph replaces the site's whole, so the picture is named again here.
    openGraph: { title, description, images: [DEFAULT_SHARE_IMAGE] },
  };
}
