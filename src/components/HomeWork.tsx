import Link from "next/link";

import { workHref } from "@/data/works";
import { PAGE_GUTTER, SITE_SURFACE } from "@/lib/layout";
import { cn } from "@/lib/utils";

/**
 * One line of the work index: the name, then the proof (numbers when there are
 * real ones) over one sentence on what it is, then the skills it shows.
 * Every fact comes from the project's own case study; nothing new is claimed.
 */
type IndexEntry = {
  title: string;
  /** Year and role. */
  meta: string;
  metrics?: { value: string; label: string }[];
  /** What it is and what I did, in one sentence. */
  line: string;
  skills: string[];
  href: string;
};

/** Product case studies, strongest first. */
const PRODUCT: IndexEntry[] = [
  {
    title: "plore",
    meta: "Team project · COGS 123",
    line: "A phone app that gives a friend group a weekly bucket list of real-world challenges. I came up with the first concepts and did research.",
    metrics: [
      { value: "11 of 11", label: "found it easy to understand" },
      { value: "23", label: "survey responses" },
    ],
    skills: ["UX research", "Playtesting", "Concept", "Presenting"],
    href: workHref("plore"),
  },
  {
    title: "Graduaid",
    meta: "2025–26",
    line: "A four-year degree planner that checks every course against UCSD's real prerequisites and quarter offerings.",
    skills: ["Product design", "Interaction design", "Information architecture", "Front-end development"],
    href: workHref("graduaid"),
  },
  {
    title: "scral",
    meta: "2026",
    line: "A public archive of writing prompted by hand-picked pictures, with a typeface I made for it.",
    skills: ["Product design", "Type design", "Full-stack development"],
    href: workHref("scral"),
  },
  {
    title: "Chirpet",
    meta: "2026",
    line: "A sky of paper birds that listens to the room and answers pitch, rhythm and beat drops.",
    skills: ["Interaction design", "Audio", "Generative art", "Web & macOS"],
    href: workHref("chirpet"),
  },
  {
    title: "Methis",
    meta: "2026",
    line: "A way to connect ideas, screenshots, readings and concepts, and to say why they belong together.",
    skills: ["Product design", "Interaction design", "Logo design", "Web development"],
    href: workHref("methis"),
  },
  {
    title: "Secretaryat",
    meta: "2026",
    line: "A desktop task tracker where finishing a task sends a horse running off the screen.",
    skills: ["Product design", "Motion", "Desktop development"],
    href: workHref("secretaryat"),
  },
];

/** Brand and graphic design. */
const BRANDING: IndexEntry[] = [
  {
    title: "Triton Finance Group",
    meta: "2025–26 · Chief Marketing Officer",
    line: "Led marketing and design for UCSD's recognized fastest-growing club, with a 20-person team.",
    metrics: [
      { value: "3,400%", label: "lift in social reach" },
      { value: "250K", label: "monthly views" },
      { value: "300+", label: "applications" },
    ],
    skills: ["Branding", "Marketing", "Social media", "Team leadership"],
    href: workHref("triton-finance-group"),
  },
  {
    title: "Brisbane 2032",
    meta: "2026 · UCSD Adwave",
    line: "A brand system for a Brisbane 2032 Olympics concept, from research to the logo, billboards and tickets.",
    skills: ["Branding", "Logo design", "Campaign design", "Research"],
    href: workHref("brisbane-2032"),
  },
  {
    title: "aeon",
    meta: "2026",
    line: "A bracelet that rewinds a few hours of your day, taken from a sprint idea to a full campaign in Firefly Boards.",
    metrics: [{ value: "Under 6 hours", label: "from sprint idea to full campaign" }],
    skills: ["Product design", "Creative direction", "Campaign design", "AI workflow"],
    href: workHref("aeon"),
  },
];

function Entry({ entry }: { entry: IndexEntry }) {
  return (
    <li className="border-t border-zinc-900/80">
      <Link
        href={entry.href}
        className="group grid items-baseline gap-x-10 gap-y-3 py-7 sm:py-9 md:grid-cols-12"
      >
        <div className="md:col-span-3">
          <h3 className="text-2xl leading-tight sm:text-[1.75rem]">
            <span className="underline decoration-transparent decoration-1 underline-offset-[5px] transition-colors group-hover:decoration-zinc-900">
              {entry.title}
            </span>
          </h3>
          <p className="mt-1.5 text-sm">{entry.meta}</p>
        </div>
        <div className="md:col-span-6">
          {entry.metrics ? (
            <dl className="mb-4 flex flex-wrap gap-x-10 gap-y-4">
              {entry.metrics.map((metric) => (
                <div key={metric.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-sm">{metric.label}</dt>
                  <dd className="text-3xl leading-none sm:text-4xl">{metric.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <p className={cn("leading-snug", entry.metrics ? "text-lg" : "text-xl sm:text-[1.4rem]")}>{entry.line}</p>
        </div>
        {/* One line on a phone; a column on the right on wider screens. */}
        <p className="text-sm leading-relaxed md:hidden">{entry.skills.join(" · ")}</p>
        <ul className="hidden text-sm leading-relaxed md:col-span-3 md:block md:text-right" aria-label="Skills">
          {entry.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </Link>
    </li>
  );
}

function WorkSection({
  id,
  title,
  entries,
  more,
  className,
}: {
  id: string;
  title: string;
  entries: IndexEntry[];
  more: { label: string; href: string };
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("relative z-40 scroll-mt-20", SITE_SURFACE, PAGE_GUTTER, className)}
    >
      {/* All black, all Scral Serif: the hierarchy comes from size alone. */}
      <div className="mx-auto w-full max-w-6xl font-display text-zinc-900">
        <h2 id={`${id}-heading`} className="text-2xl sm:text-[1.75rem]">
          {title}
        </h2>
        <ul className="mt-8 border-b border-zinc-900/80 sm:mt-10">
          {entries.map((entry) => (
            <Entry key={entry.title} entry={entry} />
          ))}
        </ul>
        <div className="mt-10 flex justify-end sm:mt-12">
          <Link
            href={more.href}
            className="group inline-flex items-center gap-1.5 text-base underline-offset-4 hover:underline"
          >
            {more.label}
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function HomeProductWork() {
  return (
    <WorkSection
      id="product"
      title="Product design"
      entries={PRODUCT}
      more={{ label: "View all projects", href: "/projects" }}
      className="pt-10 pb-16 sm:pt-14 sm:pb-20"
    />
  );
}

export function HomeBranding() {
  return (
    <WorkSection
      id="branding"
      title="Branding"
      entries={BRANDING}
      more={{ label: "View all branding", href: "/graphic-design" }}
      className="pt-6 pb-20 sm:pt-8 sm:pb-28"
    />
  );
}
