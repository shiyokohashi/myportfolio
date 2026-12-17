import Image from "next/image";
import Link from "next/link";

import { workHref } from "@/data/works";
import { PAGE_GUTTER, SITE_SURFACE } from "@/lib/layout";
import { cn } from "@/lib/utils";

type HomeProject = {
  title: string;
  summary: string;
  meta: string;
  image: string;
  href: string;
  /** Show the whole picture (a logo, say) instead of cropping it to the card. */
  contain?: boolean;
};

/** Product case studies, strongest first: the first row sits right under the intro. */
const PRODUCT: HomeProject[] = [
  {
    title: "plore",
    summary: "A weekly bucket list of real-world challenges for your friend group.",
    meta: "Team project · COGS 123",
    image: "/images/home-selected/plore.webp",
    href: workHref("plore"),
  },
  {
    title: "Graduaid",
    summary: "A UCSD degree planner that checks every course against real prerequisites and quarter offerings.",
    meta: "2026 · Product design & development",
    image: "/images/home-selected/graduaid.webp",
    href: workHref("graduaid"),
  },
  {
    title: "scral",
    summary: "An archive of pictures that hold a feeling, and a place to put that feeling into words.",
    meta: "2026 · Design & development",
    image: "/images/home-selected/scral.webp",
    href: workHref("scral"),
  },
  {
    title: "Cursor Pet",
    summary: "A pixel-art desktop pet that walks, flies and celebrates as your Cursor and Claude Code agents work.",
    meta: "2026 · Design & development",
    image: "/images/projects/cursor-pet/both-cats-cloud.png",
    href: workHref("cursor-pet"),
  },
  {
    title: "Chirpet",
    summary: "A sky of paper birds that hear the room: talk or play music, and the flock answers.",
    meta: "2026 · Design & development",
    image: "/images/projects/chirpet/listening-poster.webp",
    href: workHref("chirpet"),
  },
  {
    title: "Secretaryat",
    summary: "A task tracker where every task is a horse. Finish one, and it runs off the screen.",
    meta: "2026 · Product design & development",
    image: "/images/home-selected/secretaryat.webp",
    href: workHref("secretaryat"),
  },
];

/** Brand and graphic design. */
const BRANDING: HomeProject[] = [
  {
    title: "Triton Finance Group",
    summary: "Grew the club to 1,600+ followers and 300+ applications, with 250K monthly views and a 3,400% lift in social reach.",
    meta: "2025–26 · Chief Marketing Officer",
    image: "/images/home-selected/triton.webp",
    href: workHref("triton-finance-group"),
  },
  {
    title: "Brisbane 2032",
    summary: "An Olympic identity concept for Brisbane 2032, from kangaroo-to-athlete motion to tickets and billboards.",
    meta: "2026 · Brand identity · UCSD Adwave",
    image: "/images/banner/brisbane-bound-for-gold-billboard.png",
    href: workHref("brisbane-2032"),
  },
  {
    title: "Scot Scoop",
    summary: "An editorial monogram for Scot Scoop News, Carlmont High School's student publication.",
    meta: "2023 · Brand identity",
    // The notebook page where the monogram started.
    image: "/images/projects/scot-scoop/brainstorm-sketches.png",
    href: workHref("scot-scoop-news-logo"),
  },
];

function Card({ project }: { project: HomeProject }) {
  return (
    <Link href={project.href} className="group block">
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100">
        <Image
          src={project.image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className={cn(
            "transition-transform duration-700 ease-out group-hover:scale-[1.025]",
            project.contain ? "object-contain p-6" : "object-cover object-top",
          )}
        />
      </div>
      <h3 className="mt-4 font-display text-xl text-zinc-900">{project.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{project.summary}</p>
      <p className="mt-2 text-xs text-zinc-400">{project.meta}</p>
    </Link>
  );
}

function WorkSection({
  id,
  title,
  projects,
  more,
  className,
}: {
  id: string;
  title: string;
  projects: HomeProject[];
  more: { label: string; href: string };
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("relative z-40 scroll-mt-20", SITE_SURFACE, PAGE_GUTTER, className)}
    >
      <div className="mx-auto w-full max-w-6xl">
        <h2 id={`${id}-heading`} className="font-display text-2xl text-zinc-900 sm:text-[1.75rem]">
          {title}
        </h2>
        <ul className="mt-8 grid gap-x-8 gap-y-12 sm:mt-10 md:grid-cols-3">
          {projects.map((project) => (
            <li key={project.title}>
              <Card project={project} />
            </li>
          ))}
        </ul>
        <div className="mt-12 flex justify-end sm:mt-14">
          <Link
            href={more.href}
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-zinc-800 underline-offset-4 hover:underline"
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
      projects={PRODUCT}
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
      projects={BRANDING}
      more={{ label: "View all graphic design", href: "/graphic-design" }}
      className="pt-6 pb-20 sm:pt-8 sm:pb-28"
    />
  );
}
