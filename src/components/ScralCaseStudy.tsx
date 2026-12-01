import Image from "next/image";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { ProjectNavigation } from "@/components/ProjectNavigation";
import { PAGE_GUTTER } from "@/lib/layout";
import { cn } from "@/lib/utils";
import type { PortfolioWork } from "@/types/portfolio";

/** scral's own typeface (OFL, see src/fonts/OFL-ScralSerif.txt). */
const scralSerif = localFont({
  src: "../fonts/ScralSerif-Regular.woff2",
  weight: "400",
  display: "swap",
  // Only this page uses it, so don't preload it on the other project pages.
  preload: false,
});

const IMG = "/images/projects/scral";

type ScralCaseStudyProps = {
  work: PortfolioWork;
  prev?: PortfolioWork;
  next?: PortfolioWork;
  navBasePath?: string;
};

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm text-[#6f6f6f]">{label}</dt>
      <dd className="mt-1 text-base text-[#111]">{value}</dd>
    </div>
  );
}

function Section({
  title,
  intro,
  children,
}: {
  title: string;
  intro: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="pt-24 sm:pt-32">
      <div className="max-w-2xl">
        {/* The site's display font is set on h2 globally; this page is all Scral Serif. */}
        <h2
          className="text-3xl leading-tight tracking-tight text-[#111] sm:text-4xl"
          style={{ fontFamily: "inherit", fontWeight: 400 }}
        >
          {title}
        </h2>
        <div className="mt-5 space-y-4 text-lg leading-relaxed text-[#444] md:text-xl">
          {intro}
        </div>
      </div>
      {children}
    </section>
  );
}

function Figure({
  src,
  alt,
  width,
  height,
  caption,
  framed = false,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** Hairline border, for screenshots whose white edge would vanish into the page. */
  framed?: boolean;
  className?: string;
}) {
  return (
    <figure className={className}>
      <Image
        src={`${IMG}/${src}`}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 1152px) 100vw, 1152px"
        className={cn("h-auto w-full", framed && "border border-[#ececec]")}
      />
      {caption ? (
        <figcaption className="mt-3 text-base text-[#6f6f6f]">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

const BUILD_NOTES = [
  {
    title: "Private means private",
    text: "Access rules live in the database, on every table, so a private note stays private even if someone skips the interface and calls the API directly. Automated tests check this across accounts.",
  },
  {
    title: "Credit comes first",
    text: "A picture can't be published without a rights record. Every picture has a removal request link that doesn't need an account.",
  },
  {
    title: "A feed that holds still",
    text: "Pictures keep their natural shape. New ones join the shortest column as you scroll, so nothing you're looking at moves.",
  },
  {
    title: "Tools for curators",
    text: "Curators add pictures, schedule weekly prompts, and handle reports and removal requests inside scral.",
  },
];

export function ScralCaseStudy({ work, prev, next, navBasePath }: ScralCaseStudyProps) {
  return (
    <main
      className={cn("relative z-10 bg-white pb-32 pt-28 sm:pb-40 sm:pt-32", scralSerif.className)}
    >
      <div className={cn("mx-auto max-w-6xl", PAGE_GUTTER)}>
        <header>
          <div className="flex flex-col items-center text-center">
            <Image
              src={`${IMG}/lascaux-horse.webp`}
              alt="A red horse with a black head and legs, painted on a cave wall"
              width={646}
              height={531}
              className="h-auto w-56 sm:w-80"
              unoptimized
            />
            <h1
              className="mt-10 text-6xl leading-none tracking-tight text-[#111] sm:text-8xl"
              style={{ fontFamily: "inherit", fontWeight: 400 }}
            >
              {work.title}
            </h1>
            <p className="mt-6 max-w-xl text-xl leading-snug text-[#6f6f6f] sm:text-2xl">
              {work.summary}
            </p>
            {work.externalUrl ? (
              <a
                href={work.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 text-lg text-[#111] underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                Visit scral.app ↗
              </a>
            ) : null}
          </div>

          <dl className="mt-20 grid grid-cols-2 gap-8 border-t border-[#ececec] pt-8 lg:grid-cols-4">
            <Fact label="Year" value={work.year ?? ""} />
            <Fact label="Role" value={work.role ?? ""} />
            <Fact label="Built with" value="Next.js, Supabase" />
            <Fact label="Status" value="Live" />
          </dl>
        </header>

        <Section
          title="what does it mean to be human?"
          intro={
            <>
              <p>
                scral opens with that question, under a horse from the Lascaux cave paintings:
                a picture someone left on a wall, still being looked at.
              </p>
              <p>
                Below it, the verbs keep changing: to weep, to mend, to wonder. The line always
                ends on &ldquo;to scrawl,&rdquo; with the logo as its s.
              </p>
            </>
          }
        >
          <Figure
            className="mt-12"
            src="intro.webp"
            alt="scral's intro screen: the Lascaux horse above the words what does it mean to be human? to weep, to mend, to scrawl."
            width={2880}
            height={1800}
            framed
          />
        </Section>

        <Section
          title="Look"
          intro={
            <p>
              The front page is the archive: paintings, photographs, film stills and printed
              pages, all picked by hand. The layout is white and quiet. Under many pictures
              is the start of something someone wrote, so the writing is part of browsing.
            </p>
          }
        >
          <Figure
            className="mt-12"
            src="archive.webp"
            alt="The scral archive: this week's prompt above a spacious grid of pictures, many with a line of writing beneath"
            width={2880}
            height={1800}
            framed
          />
        </Section>

        <Section
          title="Write before you know"
          intro={
            <>
              <p>
                Knowing the history of a picture changes what you see in it. So a
                picture&rsquo;s backstory starts folded away, with a line inviting you to
                write what you see first. You can still open it whenever you like.
              </p>
              <p>
                A response can be a line, a poem, a scene or a whole story. Publish it, keep
                it as a private note, or save a draft for later.
              </p>
            </>
          }
        >
          <Figure
            className="mt-12"
            src="image.webp"
            alt="A picture page: a 1903 print of a loaf of bread beside its credits, a link to its backstory and a large space to write"
            width={2880}
            height={1800}
            caption="Scottish Champion Batch, from Owen Simmons's The Book of Bread, 1903."
            framed
          />
        </Section>

        <Section
          title="One prompt a week"
          intro={
            <p>
              Each week features one picture or a pair, often with a question. Other
              people&rsquo;s responses stay folded until you&rsquo;ve written your own or
              chosen to just read. It&rsquo;s a nudge, not a lock, so your answer
              doesn&rsquo;t start as an echo of someone else&rsquo;s.
            </p>
          }
        >
          <Figure
            className="mt-12"
            src="this-week.webp"
            alt="A weekly pair: a Depression-era photograph beside a print of a loaf of bread, with the question What is your humble bread that rises to satiate your hunger?"
            width={2880}
            height={1800}
            framed
          />
        </Section>

        <Section
          title="Keep, and come back"
          intro={
            <p>
              Pictures and writing can be saved together in collections. If you return to a
              picture four or more weeks after saving it, scral asks you to look again: what
              do you notice now?
            </p>
          }
        />

        <Section
          title="A mark and a typeface"
          intro={
            <>
              <p>The logo is a single stroke that swells and thins into an s.</p>
              <p>
                The whole site is set in Scral Serif, a blend of two open-source typefaces,
                Crimson Text and Tinos. This page uses it too.
              </p>
            </>
          }
        >
          <Figure
            className="mx-auto mt-12 max-w-xl"
            src="mark.webp"
            alt="The scral logo: a black calligraphic s drawn as one slanted stroke"
            width={1536}
            height={1024}
          />
          <Figure
            className="mt-16"
            src="scral-serif.webp"
            alt="Scral Serif compared line by line with its sources, Crimson Text and Tinos"
            width={2033}
            height={997}
            caption="Scral Serif, in black, between its two sources"
          />
        </Section>

        <Section
          title="Under the quiet"
          intro={
            <p>
              People trust scral with private writing and artists&rsquo; work. Much of the
              build went into protecting both.
            </p>
          }
        >
          <dl className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {BUILD_NOTES.map((note) => (
              <div key={note.title} className="border-t border-[#ececec] pt-5">
                <dt className="text-xl text-[#111]">{note.title}</dt>
                <dd className="mt-2 text-lg leading-relaxed text-[#444]">{note.text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <p className="mt-24 text-base leading-relaxed text-[#6f6f6f]">
          Horse: Lascaux cave painting, reproduction in the Anthropos Pavilion, Moravian
          Museum, Brno. Photo:{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:Cave_painting,_Anthropos_(2).jpeg"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-[#111]"
          >
            DaBler, Wikimedia Commons
          </a>
          , public domain. Pictures and writing in the screenshots belong to their creators
          and are credited on scral.
        </p>

        <ProjectNavigation prev={prev} next={next} basePath={navBasePath} />
      </div>
    </main>
  );
}
