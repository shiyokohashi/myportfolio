import Image from "next/image";
import type { ReactNode } from "react";

import { ProjectNavigation } from "@/components/ProjectNavigation";
import { PAGE_GUTTER, SITE_SURFACE } from "@/lib/layout";
import { cn } from "@/lib/utils";
import {
  isTodo,
  type CaseStudy,
  type CaseStudyChapter,
  type CaseStudyMedia,
  type CaseStudyStat,
  type Copy,
} from "@/types/caseStudy";
import type { PortfolioWork } from "@/types/portfolio";

/** Marked spots for copy show while the site runs locally, never on the live site. */
const SHOW_TODOS = process.env.NODE_ENV !== "production";

function hasCopy(copy: Copy | undefined): copy is Copy {
  if (copy === undefined || copy === "") return false;
  return !isTodo(copy) || SHOW_TODOS;
}

/** Written copy as given, or a dashed box with the hint for what to write. */
function Text({ copy, as: Tag = "p", className }: { copy?: Copy; as?: "p" | "h1" | "h2" | "h3" | "span"; className?: string }) {
  if (!hasCopy(copy)) return null;
  if (isTodo(copy)) {
    return (
      <Tag className={cn(className, "case-todo")}>
        <span className="case-todo__tag">Write</span> {copy.todo}
      </Tag>
    );
  }
  return <Tag className={className}>{withLinks(copy)}</Tag>;
}

/** Turns `[words](https://…)` in copy into links that open in a new tab. */
function withLinks(text: string): ReactNode {
  const parts = text.split(/(\[[^\]]+\]\(https?:\/\/[^)\s]+\))/g);
  if (parts.length === 1) return text;
  return parts.map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
    if (!link) return part;
    return (
      <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:opacity-70">
        {link[1]}
      </a>
    );
  });
}

function Media({ item, priority }: { item: CaseStudyMedia; priority?: boolean }) {
  const remote = item.src.startsWith("http");
  // A picture with its own size is shown whole, at its own shape.
  const whole = Boolean(item.width && item.height);
  if (whole && !item.video) {
    return (
      <figure className="min-w-0">
        <div>
          <Image
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 1100px"
            className="mx-auto h-auto max-h-[640px] w-auto max-w-full"
            style={{ maxWidth: `min(100%, ${item.width}px)` }}
          />
        </div>
        <Text copy={item.caption} className="mt-3 text-sm leading-relaxed text-zinc-500" />
      </figure>
    );
  }
  return (
    <figure className={cn("min-w-0", item.phone && "mx-auto w-full max-w-[220px]")}>
      <div
        className={cn(
          "relative overflow-hidden bg-zinc-100",
          item.phone ? "aspect-[393/798]" : "aspect-[16/10]",
        )}
      >
        {item.video ? (
          <video
            src={item.src}
            poster={item.poster}
            className="h-full w-full bg-zinc-950 object-contain"
            controls
            playsInline
            // Enough to paint the first frame, so a video without a poster isn't a blank box.
            preload={item.poster ? "none" : "metadata"}
          />
        ) : remote ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.src} alt={item.alt} loading={priority ? "eager" : "lazy"} className="h-full w-full object-cover object-top" />
        ) : (
          <Image src={item.src} alt={item.alt} fill priority={priority} sizes="(max-width: 1024px) 100vw, 1100px" className="object-cover object-top" />
        )}
      </div>
      <Text copy={item.caption} className="mt-3 text-sm leading-relaxed text-zinc-500" />
    </figure>
  );
}

function Stats({ stats, large }: { stats: CaseStudyStat[]; large?: boolean }) {
  return (
    <dl className="grid gap-10 sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt className="sr-only">{stat.label}</dt>
          <dd>
            <p className={cn("font-display text-zinc-900", large ? "text-5xl sm:text-6xl" : "text-4xl")}>{stat.value}</p>
            <p className="mt-2 text-sm font-medium text-zinc-900">{stat.label}</p>
            <Text copy={stat.note} className="mt-1 text-sm leading-relaxed text-zinc-500" />
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Chapter({ chapter }: { chapter: CaseStudyChapter }) {
  const phones = chapter.media?.every((item) => item.phone);
  return (
    <section className="border-t border-zinc-200 pt-10">
      {/* A label that only repeats the headline is left out. */}
      {typeof chapter.headline === "string" && chapter.headline.toLowerCase() === chapter.label.toLowerCase() ? null : (
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-400">{chapter.label}</p>
      )}
      <Text copy={chapter.headline} as="h3" className="mt-3 font-display text-2xl text-zinc-900 sm:text-3xl" />
      <Text copy={chapter.takeaway} className="mt-3 max-w-3xl text-lg leading-snug text-zinc-900 sm:text-xl" />

      {chapter.body?.length ? (
        <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-zinc-600">
          {chapter.body.map((copy, index) => (
            <Text key={index} copy={copy} />
          ))}
        </div>
      ) : null}

      {chapter.listen ? (
        <figure className="mt-6 max-w-md">
          <figcaption className="text-sm text-zinc-500">{chapter.listen.label}</figcaption>
          <iframe
            title={chapter.listen.label}
            src={`https://open.spotify.com/embed/track/${chapter.listen.spotifyTrack}?utm_source=generator&theme=0`}
            className="mt-2 block h-[80px] w-full border-0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </figure>
      ) : null}

      {chapter.points?.length ? (
        <ul className="mt-6 max-w-2xl space-y-2 text-base leading-relaxed text-zinc-600">
          {chapter.points.map((point) => (
            <li key={point} className="flex gap-3">
              <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-zinc-400" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {chapter.stats?.length ? (
        <div className="mt-10">
          <Stats stats={chapter.stats} />
        </div>
      ) : null}

      {chapter.cards?.length ? (
        <ul className={cn("mt-10 grid gap-8", chapter.cards.length % 3 === 0 ? "md:grid-cols-3" : "md:grid-cols-2")}>
          {chapter.cards.map((card) => (
            <li key={card.label} className="border-t border-zinc-300 pt-4">
              <p className="text-sm font-medium text-zinc-900">{card.label}</p>
              <p className="mt-2 text-base leading-relaxed text-zinc-600">{card.text}</p>
            </li>
          ))}
        </ul>
      ) : null}

      {chapter.quotes?.length ? (
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {chapter.quotes.map((quote) => (
            <li key={quote.text} className="bg-[#f6f3ec] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              <p className="font-display text-lg leading-snug text-zinc-900">“{quote.text}”</p>
              {quote.source ? <p className="mt-3 text-xs text-zinc-500">{quote.source}</p> : null}
            </li>
          ))}
        </ul>
      ) : null}

      {chapter.media?.length ? (
        <div
          className={cn(
            "mt-10 grid gap-8",
            phones
              ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
              : chapter.columns === 4
                ? "grid-cols-2 lg:grid-cols-4"
                : chapter.columns === 3
                  ? "grid-cols-2 md:grid-cols-3"
                  : chapter.media.length > 1 && "md:grid-cols-2",
          )}
        >
          {chapter.media.map((item) => (
            // A wide strip, like a toolbar, needs the full row to stay readable.
            <div key={item.src} className={cn(item.width && item.height && item.width / item.height > 5 && "md:col-span-2")}>
              <Media item={item} />
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-400">{label}</dt>
      <dd className="mt-2 text-sm leading-relaxed text-zinc-900">{children}</dd>
    </div>
  );
}

type CaseStudyPageProps = {
  study: CaseStudy;
  prev?: PortfolioWork;
  next?: PortfolioWork;
  /** Where the previous and next links point, e.g. /graphic-design. */
  navBasePath?: string;
  /** Shown in place of the cover picture, e.g. something to play with. */
  coverSlot?: ReactNode;
};

/** A case study laid out as: question, summary, numbers, then Discovery, Design and Impact. */
function TeamFact({ team }: { team: NonNullable<CaseStudy["facts"]["team"]> }) {
  return (
            <Fact label="Team">
              {isTodo(team) ? (
                <Text copy={team} as="span" />
              ) : (
                <ul className="space-y-1">
                  {team.map((person) => (
                    <li key={person.name}>
                      {person.name}
                      <span className="block text-zinc-500">{person.role}</span>
                    </li>
                  ))}
                </ul>
              )}
            </Fact>
  );
}

export function CaseStudyPage({ study, prev, next, navBasePath = "/projects", coverSlot }: CaseStudyPageProps) {
  const { hero, overview, facts, metrics, acts, links } = study;

  return (
    <main className={cn("relative z-10 pb-32 pt-24 sm:pb-40 sm:pt-28", SITE_SURFACE)}>
      <div className={cn("mx-auto max-w-6xl", PAGE_GUTTER)}>
        {/* Hero: the problem as a question, the skills it shows, the product. */}
        <header>
          <p className="text-sm text-zinc-400">{hero.eyebrow}</p>
          <Text copy={hero.question} as="h1" className="mt-4 max-w-4xl font-display text-4xl leading-[1.1] text-zinc-900 sm:text-5xl" />
          <ul className="mt-8 flex flex-wrap gap-2">
            {hero.skills.map((skill) => (
              <li key={skill} className="border border-zinc-300 px-3 py-1 text-xs text-zinc-600">
                {skill}
              </li>
            ))}
          </ul>
          <div className="mt-12">
            {coverSlot ?? <Media item={hero.cover} priority />}
          </div>
        </header>

        {/* Overview: what it is, where it came from, the problem, how it works. */}
        <section className="mt-24 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-display text-3xl text-zinc-900 sm:text-4xl">{overview.name}</h2>
            <Text copy={overview.definition} className="mt-4 text-xl leading-snug text-zinc-900" />
          </div>
          <div className="space-y-8">
            {hasCopy(overview.origin) ? (
              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-400">Origin</h3>
                <Text copy={overview.origin} className="mt-2 text-base leading-relaxed text-zinc-600" />
              </div>
            ) : null}
            {hasCopy(overview.problem) ? (
              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-400">Problem</h3>
                <Text copy={overview.problem} className="mt-2 text-base leading-relaxed text-zinc-600" />
              </div>
            ) : null}
            <div>
              <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-400">How it works</h3>
              {isTodo(overview.howItWorks) ? (
                <Text copy={overview.howItWorks} />
              ) : (
                <ol className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
                  {overview.howItWorks.map((step, index) => (
                    <li key={step} className="contents">
                      {index > 0 ? (
                        <span aria-hidden className="hidden text-zinc-400 sm:block">
                          →
                        </span>
                      ) : null}
                      <span className="border border-zinc-200 bg-white px-4 py-3 text-sm leading-snug text-zinc-900">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </section>

        {/* The 30-second facts. */}
        <dl className="mt-20 grid gap-8 border-y border-zinc-200 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <Fact label="My role">
            <Text copy={facts.role} as="span" />
          </Fact>
          {facts.team ? <TeamFact team={facts.team} /> : null}
          <Fact label="Timeline">
            <Text copy={facts.timeline} as="span" />
          </Fact>
          <Fact label="Outcome">
            <Text copy={facts.outcome} as="span" />
          </Fact>
        </dl>

        {metrics.length ? (
          <div className="mt-16">
            <Stats stats={metrics} large />
          </div>
        ) : null}

        {/* Discovery, Design, Impact. */}
        {acts.map((act) => (
          <div key={act.title} className="mt-32">
            <h2 className="font-display text-5xl text-zinc-900 sm:text-7xl">{act.title}</h2>
            <div className="mt-12 space-y-20">
              {act.chapters.map((chapter) => (
                <Chapter key={chapter.label} chapter={chapter} />
              ))}
            </div>
          </div>
        ))}

        {links.length ? (
          <section className="mt-32 border-t border-zinc-200 pt-10">
            <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-400">See more</h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <span className="font-display text-xl text-zinc-900 underline decoration-zinc-300 underline-offset-4 group-hover:decoration-zinc-600">
                      {link.label} ↗
                    </span>
                    {link.note ? <span className="mt-1 block text-sm text-zinc-500">{link.note}</span> : null}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {study.credits ? <p className="mt-16 text-xs text-zinc-400">{study.credits}</p> : null}

        <ProjectNavigation prev={prev} next={next} basePath={navBasePath} className="mt-24" />
      </div>
    </main>
  );
}
