import Image from "next/image";
import Link from "next/link";

import { workHref } from "@/data/works";
import { PAGE_GUTTER, SITE_SURFACE } from "@/lib/layout";
import { cn } from "@/lib/utils";

type SelectedProject = {
  title: string;
  summary: string;
  meta: string;
  image: string;
  href: string;
  external?: boolean;
};

/** Six strongest projects, first thing under the desktop. Product first; branding and graphics come later. */
const SELECTED: SelectedProject[] = [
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
    title: "Secretaryat",
    summary: "A task tracker where every task is a horse. Finish one, and it runs off the screen.",
    meta: "2026 · Product design & development",
    image: "/images/home-selected/secretaryat.webp",
    href: workHref("secretaryat"),
  },
  {
    title: "Deskkeeper",
    summary: "A desktop app for sorting downloads, screenshots and loose files in seconds.",
    meta: "2026 · Design & development",
    image: "/images/home-selected/deskkeeper.webp",
    href: workHref("deskkeeper"),
  },
  {
    title: "Triton Finance Group",
    summary: "Grew the club to 700+ followers and 200+ applications, with 250K monthly views and a 3,400% lift in social reach.",
    meta: "2025–26 · Chief Marketing Officer",
    image: "/images/home-selected/triton.webp",
    href: workHref("triton-trading-group"),
  },
];

function CardBody({ project }: { project: SelectedProject }) {
  return (
    <>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] bg-zinc-100 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_28px_-12px_rgba(0,0,0,0.18)] ring-1 ring-black/5">
        <Image
          src={project.image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        />
      </div>
      <h3 className="mt-4 font-display text-xl text-zinc-900">
        {project.title}
        {project.external ? <span className="ml-1 text-sm text-zinc-400">↗</span> : null}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{project.summary}</p>
      <p className="mt-2 text-xs text-zinc-400">{project.meta}</p>
    </>
  );
}

export function HomeSelectedProjects() {
  return (
    <section
      id="selected"
      aria-labelledby="selected-heading"
      className={cn("home-selected relative z-40 py-20 sm:py-28", SITE_SURFACE, PAGE_GUTTER)}
    >
      <div className="mx-auto w-full max-w-6xl">
        <h2 id="selected-heading" className="font-display text-2xl text-zinc-900 sm:text-[1.75rem]">
          Selected projects
        </h2>
        <ul className="mt-8 grid gap-x-8 gap-y-12 sm:mt-10 md:grid-cols-3">
          {SELECTED.map((project) => (
            <li key={project.title}>
              {project.external ? (
                <a href={project.href} target="_blank" rel="noopener noreferrer" className="group block">
                  <CardBody project={project} />
                </a>
              ) : (
                <Link href={project.href} className="group block">
                  <CardBody project={project} />
                </Link>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-14 flex justify-center sm:mt-16">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white"
          >
            View all projects
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
