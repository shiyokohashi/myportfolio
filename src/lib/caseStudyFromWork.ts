import {
  todo,
  type CaseStudy,
  type CaseStudyCard,
  type CaseStudyChapter,
  type CaseStudyMedia,
} from "@/types/caseStudy";
import type { PortfolioSection, PortfolioSectionItem, PortfolioWork } from "@/types/portfolio";

const isVideo = (src: string) => /\.(mp4|mov|webm)$/i.test(src);

/** "Brisbane Olympics (2026)" → "Brisbane Olympics" */
const plainTitle = (title: string) => title.replace(/\s*\([^)]*\)\s*$/, "");

function itemMedia(item: PortfolioSectionItem, alt: string): CaseStudyMedia[] {
  const caption = [item.title, item.shot?.visual ?? item.description].filter(Boolean).join(": ") || undefined;
  const out: CaseStudyMedia[] = [];
  const src = item.image ?? item.video;
  if (src) {
    out.push({
      src,
      alt: item.title ?? alt,
      caption,
      video: Boolean(item.video && !item.image) || isVideo(src),
      width: item.displayWidth && item.width && item.height ? item.displayWidth : item.width,
      height:
        item.displayWidth && item.width && item.height
          ? Math.round((item.height / item.width) * item.displayWidth)
          : item.height,
    });
  }
  if (item.executionVideo) {
    out.push({
      src: item.executionVideo,
      alt: `${item.title ?? alt}, as filmed`,
      caption: src ? undefined : caption,
      video: true,
      width: item.executionVideoWidth,
      height: item.executionVideoHeight,
    });
  }
  return out;
}

function sectionChapter(section: PortfolioSection, workTitle: string): CaseStudyChapter {
  const cards: CaseStudyCard[] = [];
  const points: string[] = [];
  const media: CaseStudyMedia[] = [];

  for (const column of section.columns ?? []) {
    cards.push({ label: column.title, text: column.description ?? "" });
    for (const group of column.descriptionGroups ?? []) points.push(...(group.points ?? []));
  }
  for (const group of section.descriptionGroups ?? []) {
    for (const entry of group.entries ?? []) cards.push({ label: entry.title, text: entry.description });
    if (group.points?.length) points.push(...group.points.map((point) => `${group.heading}: ${point}`));
  }
  if (section.featureWrap) {
    const { image, left, right } = section.featureWrap;
    media.push({ src: image.image, alt: section.featureWrap.heading ?? section.title, width: image.displayWidth ?? image.width, height: image.displayWidth ? Math.round((image.height / image.width) * image.displayWidth) : image.height });
    for (const feature of [...left, ...right]) cards.push({ label: feature.title, text: feature.description });
  }
  for (const item of section.items) {
    media.push(...itemMedia(item, `${workTitle}: ${section.title}`));
    // A text-only item reads as a card.
    if (!item.image && !item.video && !item.executionVideo && item.title) {
      cards.push({ label: item.title, text: item.description ?? "" });
    }
  }

  const layout = section.itemsLayout;
  return {
    label: section.title,
    headline: todo(`A headline for ${section.title.toLowerCase()}`),
    takeaway: section.description ?? todo(`One sentence on ${section.title.toLowerCase()}.`),
    points: points.length ? points : undefined,
    cards: cards.length ? cards : undefined,
    media: media.length ? media : undefined,
    columns: layout === "grid-4" || layout === "storyboard" ? 4 : layout === "grid-3" ? 3 : undefined,
  };
}

function coverOf(work: PortfolioWork): CaseStudyMedia {
  const alt = plainTitle(work.title);
  if (work.editorialHero) {
    const { video, width, height } = work.editorialHero;
    return { src: video, alt, video: true, width, height };
  }
  if (work.thumbnail) {
    return {
      src: work.thumbnail,
      alt,
      video: isVideo(work.thumbnail),
      width: work.mediaAspect?.width,
      height: work.mediaAspect?.height,
    };
  }
  const first = work.sections?.flatMap((s) => s.items).find((item) => item.image ?? item.video);
  return first ? itemMedia(first, alt)[0] : { src: work.images?.[0] ?? "", alt };
}

/** Copy written for a page laid out from its existing project page. */
export type WorkCopy = {
  /** A cover picture to use instead of the first picture in the sections. */
  cover?: { src: string; width: number; height: number };
  question: string;
  origin?: string;
  problem?: string;
  howItWorks: [string, string, string];
  outcome: string;
  research?: { headline: string; takeaway: string; body?: string };
  /** Headline for the "Approach" part (the old page's later paragraphs). */
  approach?: string;
  process?: string;
  /** By section title. */
  headlines: Record<string, string>;
  /** By section title, for sections whose old page had no description. */
  takeaways?: Record<string, string>;
  results: { headline: string; takeaway: string; body?: string };
  next: { headline: string; takeaway: string };
};

/**
 * An existing project page, laid out as a case study. Everything already
 * written carries over word for word; what the template asks for and the old
 * page didn't have becomes a todo(...) spot to write.
 */
export function caseStudyFromWork(work: PortfolioWork, copy?: WorkCopy): CaseStudy {
  const name = plainTitle(work.title);
  const [first, ...rest] = work.description;
  const lower = name.toLowerCase();

  const design: CaseStudyChapter[] = [];
  if (rest.length) {
    design.push({
      label: "Approach",
      headline: copy?.approach ?? todo("A headline for your approach"),
      takeaway: rest[0],
      body: rest.slice(1),
    });
  }
  if (work.workflow) {
    const { title, steps, image } = work.workflow;
    design.push({
      label: "Process",
      headline: title,
      takeaway: copy?.process ?? todo("One sentence on how the work came together."),
      points: steps,
      media: image ? [{ src: image.src, alt: image.alt ?? title, caption: image.caption, width: image.width, height: image.height }] : undefined,
    });
  }
  for (const section of work.sections ?? []) {
    const chapter = sectionChapter(section, name);
    const headline = copy?.headlines[section.title];
    const takeaway = copy?.takeaways?.[section.title];
    if (headline) chapter.headline = headline;
    if (takeaway && !section.description) chapter.takeaway = takeaway;
    design.push(chapter);
  }
  if (!design.length) {
    design.push({ label: "The work", headline: todo("A headline for the work"), takeaway: todo("One sentence on what you made.") });
  }

  // The cover is the first picture of the work, shown whole, and isn't repeated
  // below. A video-only hero (aeon) or a thumbnail is the fallback.
  let cover = coverOf(work);
  if (copy?.cover) {
    cover = { ...copy.cover, alt: plainTitle(work.title) };
  } else if (!work.editorialHero) {
    const chapter = design.find((c) => c.media?.some((m) => m.width && m.height));
    const first = chapter?.media?.find((m) => m.width && m.height);
    if (chapter && first) {
      cover = { ...first, caption: undefined };
      chapter.media = chapter.media?.filter((m) => m !== first);
      if (!chapter.media?.length) chapter.media = undefined;
      // Keep what the picture's caption said.
      if (first.caption) chapter.body = [first.caption, ...(chapter.body ?? [])];
    }
  }

  return {
    slug: work.slug,
    hero: {
      eyebrow: [name, work.tags?.slice(0, 2).join(", "), work.year].filter(Boolean).join(" · "),
      question: copy?.question ?? todo(`The problem ${name} answers, as a question in one sentence.`),
      skills: work.tags ?? [],
      cover,
    },
    overview: {
      name,
      definition: work.editorialHero?.tagline ?? work.summary,
      origin: first ?? copy?.origin ?? todo(`Where ${name} came from.`),
      problem:
        copy?.problem ?? work.challenge?.text ?? todo(`The problem in two or three sentences: what wasn't working before ${name}.`),
      howItWorks: copy?.howItWorks ?? todo("Three short steps for how it works or how you made it, e.g. research → concept → final."),
    },
    facts: {
      role: work.role ?? work.medium ?? todo("Your role"),
      team: copy ? undefined : todo("Solo, or who else worked on it"),
      timeline: work.year ?? todo("When, and for how long"),
      outcome: copy?.outcome ?? todo("Where it stands, or what came of it"),
    },
    metrics: [],
    acts: [
      // A project with written copy but no research section skips Discovery.
      ...(copy && !copy.research ? [] : [{
        title: "Discovery" as const,
        chapters: [
          {
            label: "Research",
            headline: copy?.research?.headline ?? todo(`A headline for what you learned before designing ${name}`),
            takeaway: copy?.research?.takeaway ?? todo("One sentence: what you looked at or who you talked to, and what it led to."),
            body: copy
              ? copy.research?.body
                ? [copy.research.body]
                : undefined
              : [todo("The research, references or brief behind the work. Add real quotes if you have them.")],
          },
        ],
      }]),
      { title: "Design", chapters: design },
      {
        title: "Impact",
        chapters: [
          {
            label: "Results",
            headline: copy?.results.headline ?? todo(`A headline for what ${name} achieved`),
            takeaway: copy?.results.takeaway ?? todo("One sentence with your strongest result."),
            body: copy
              ? copy.results.body
                ? [copy.results.body]
                : undefined
              : [todo(`Real results only, e.g. who used ${lower}, numbers, or feedback. Leave this out if there are none.`)],
          },
          {
            label: "Next steps",
            headline: copy?.next.headline ?? todo("A headline for what's next"),
            takeaway: copy?.next.takeaway ?? todo("One sentence on what you'd do next."),
          },
        ],
      },
    ],
    links: [
      ...(work.externalUrl ? [{ label: "Visit the site", href: work.externalUrl }] : []),
      ...(work.pdfUrl ? [{ label: "Read the PDF", href: work.pdfUrl }] : []),
    ],
  };
}
