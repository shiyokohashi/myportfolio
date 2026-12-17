/**
 * The shape of a case study page, after the structure of the DemocracyOS case
 * study: a question up top, a 30-second summary, then Discovery, Design and Impact.
 *
 * Any text can be a `todo("…")` instead: a marked spot for copy still to write.
 * While the site runs locally it shows as a dashed box with the hint; on the
 * live site it shows nothing.
 */

export type Todo = { todo: string };

/** Copy that is written, or a marked spot for it. */
export type Copy = string | Todo;

export const todo = (hint: string): Todo => ({ todo: hint });

export function isTodo(copy: unknown): copy is Todo {
  return typeof copy === "object" && copy !== null && !Array.isArray(copy) && "todo" in copy;
}

export type CaseStudyMedia = {
  src: string;
  alt: string;
  caption?: Copy;
  /** A phone screen: drawn narrow and tall. */
  phone?: boolean;
  video?: boolean;
  /** A still shown before a video plays. */
  poster?: string;
  /** The picture's own size: shown whole at that shape instead of cropped to 16:10. */
  width?: number;
  height?: number;
};

/** A short labelled point, shown as one of a row of cards. */
export type CaseStudyCard = { label: string; text: string };

export type CaseStudyQuote = {
  text: string;
  /** Who said it, e.g. "Playtest 2 survey". */
  source?: string;
};

/** One part of an act: a label, a headline, the one-line takeaway, then detail. */
export type CaseStudyChapter = {
  label: string;
  headline: Copy;
  /** The one sentence a skimmer reads. */
  takeaway: Copy;
  body?: Copy[];
  /** Short facts shown as a list. */
  points?: string[];
  quotes?: CaseStudyQuote[];
  cards?: CaseStudyCard[];
  /** Numbers shown large, e.g. results. */
  stats?: CaseStudyStat[];
  media?: CaseStudyMedia[];
  /** A song to play beside the text, as a Spotify player. */
  listen?: { label: string; spotifyTrack: string };
  /** How many pictures per row on a wide screen (default 2). */
  columns?: 2 | 3 | 4;
};

export type CaseStudyStat = {
  value: string;
  label: string;
  note?: Copy;
};

export type CaseStudyAct = {
  title: "Discovery" | "Design" | "Build" | "Impact";
  chapters: CaseStudyChapter[];
};

export type CaseStudyLink = { label: string; href: string; note?: string };

export type CaseStudy = {
  slug: string;
  hero: {
    /** Small line above the headline, e.g. the project and course. */
    eyebrow: string;
    /** The problem as a question: "What if…?" */
    question: Copy;
    /** Four or five skills this project shows. */
    skills: string[];
    cover: CaseStudyMedia;
  };
  overview: {
    name: string;
    /** What it is, in one line. */
    definition: Copy;
    origin: Copy;
    problem: Copy;
    /** Three steps, drawn as a flow. */
    howItWorks: [string, string, string] | Todo;
  };
  facts: {
    role: Copy;
    /** Left out when it was a solo project or isn't known. */
    team?: { name: string; role: string }[] | Todo;
    timeline: Copy;
    outcome: Copy;
  };
  /** Up to three numbers, each with a line of explanation. */
  metrics: CaseStudyStat[];
  acts: CaseStudyAct[];
  links: CaseStudyLink[];
  credits?: string;
};
