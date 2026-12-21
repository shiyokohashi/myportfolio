import Link from "next/link";

import { HeadRotation, type Words } from "@/components/HeadRotation";
import { SITE_SURFACE } from "@/lib/layout";
import { cn } from "@/lib/utils";
import { HomeContactLinks } from "@/components/HomeContactLinks";

/** "shiyo" and "ohashi": bold sans, half above the middle line of the page. */
const NAME =
  "block font-sans text-[clamp(3rem,7vw,8rem)] leading-none font-normal tracking-tight text-zinc-900 sm:-mt-[clamp(1.5rem,3.5vw,4rem)]";

/**
 * `question` sits under "shiyo" while the piece is on my head: what the project set out to answer.
 * `glow` is how strongly its colour carries onto my dark hair (0.5 unless set); mostly-white
 * pieces get little or none, or they'd wash my hair out to grey.
 */
type Piece = {
  id: string;
  title: string;
  image: string;
  question?: string;
  glow?: number;
};
type Group = { name: string; pieces: Piece[] };

/** Everything on the site that could be projected onto me; the turn uses the ones in ON_THE_TURN. */
const GROUPS: Group[] = [
  {
    name: "Paintings",
    pieces: [
      {
        id: "tiger-daughter",
        title: "Tiger Daughter",
        image: "/images/paintings/tiger-daughter-2026.png",
      },
      {
        id: "ride-or-die",
        title: "Ride or Die",
        image: "/images/paintings/thumbs/ride-or-die.png",
      },
      {
        id: "untitled",
        title: "Untitled (family and cranes)",
        image: "/images/paintings/thumbs/family-and-cranes.png",
      },
      {
        id: "girl-dinner",
        title: "Girl Dinner",
        image: "/images/paintings/getting-ready.jpeg",
      },
      {
        id: "momdonna",
        title: "Diptych: Momdonna",
        image: "/images/banner/gold-halo.png",
      },
      {
        id: "and-child",
        title: "Diptych: And Child",
        image: "/images/paintings/girl-dinner.jpeg",
      },
      {
        id: "leaving-the-nest",
        title: "Leaving the Nest",
        image: "/images/paintings/thumbs/panorama-2026.jpeg",
      },
      {
        id: "portrait-mode",
        title: "Portrait Mode",
        image: "/images/banner/portrait-mode.png",
      },
      {
        id: "teething",
        title: "Teething",
        image: "/images/paintings/teething.jpeg",
      },
    ],
  },
  {
    name: "Drawings and cartoons",
    pieces: [
      {
        id: "touch-some-grass",
        title: "Touch Some Grass",
        image: "/images/sketches/touch-some-grass.png",
      },
      {
        id: "furry-is-back",
        title: "Furry Is Back",
        image: "/images/sketches/furry-is-back.png",
      },
      {
        id: "chopsticks",
        title: "Chopsticks",
        image: "/images/sketches/chopsticks.png",
      },
      {
        id: "blue-floral-portrait",
        title: "Blue Floral Portrait",
        image: "/images/sketches/blue-floral-portrait.png",
      },
      {
        id: "portrait-study",
        title: "Portrait Study",
        image: "/images/sketches/portrait-study.png",
      },
      {
        id: "mouth-studies",
        title: "Mouth Studies",
        image: "/images/sketches/mouth-studies.png",
      },
      {
        id: "portrait-sketches",
        title: "Portrait Sketches",
        image: "/images/sketches/portrait-sketches.png",
      },
      {
        id: "tree-and-sunflowers",
        title: "Tree and Sunflowers",
        image: "/images/sketches/tree-and-sunflowers.png",
      },
      {
        id: "farmers-market",
        title: "Farmers Market",
        image: "/images/sketches/farmers-market.png",
      },
      {
        id: "kitchen-gathering",
        title: "Kitchen Gathering",
        image: "/images/sketches/kitchen-gathering.png",
      },
      {
        id: "fashion-sketch",
        title: "Fashion Illustrations",
        image: "/images/sketches/fashion-sketch.png",
      },
      {
        id: "chinatown-street",
        title: "Chinatown Street",
        image: "/images/sketches/chinatown-street.png",
      },
      {
        id: "market-day",
        title: "Market Day",
        image: "/images/sketches/market-day.png",
      },
    ],
  },
  {
    name: "Projects",
    pieces: [
      {
        id: "plore",
        title: "plore",
        image: "/images/home-selected/plore.webp",
        question:
          "How do I get my friends off our phones and out doing things together?",
      },
      {
        id: "graduaid",
        title: "Graduaid",
        image: "/images/projects/graduaid.png",
      },
      {
        id: "scral",
        title: "scral",
        image: "/images/projects/scral/intro.webp",
        glow: 0,
        question: "What does one picture make each of us want to write?",
      },
      {
        id: "chirpet",
        title: "Chirpet",
        image: "/images/projects/chirpet/day.webp",
        glow: 0.2,
        question: "What if my screen could hear the room?",
      },
      {
        id: "methis",
        title: "Methis",
        image: "/images/projects/methis/demo-day.webp",
        glow: 0,
        question:
          "How can I connect annotations from different media I consume?",
      },
      {
        id: "secretaryat",
        title: "Secretaryat",
        image: "/images/projects/secretaryat/poster.jpg",
        question: "What if finishing a task felt like setting something free?",
      },
      {
        id: "cursor-pet",
        title: "Cursor Pet",
        image: "/images/projects/cursor-pet/both-cats-cloud.png",
      },
      {
        id: "deskkeeper",
        title: "Deskkeeper",
        image: "/images/projects/deskkeeper.png",
      },
      {
        id: "tabl",
        title: "tabl",
        image: "/images/projects/tabl.png",
        glow: 0.2,
        question:
          "How do I keep creative work in sight, not buried in folders?",
      },
      {
        id: "imployed",
        title: "Imployed",
        image: "/images/projects/imployed/poster.png",
      },
      { id: "enro", title: "Enro", image: "/images/projects/enro/poster.webp" },
      {
        id: "portfolio-sketchbook",
        title: "Portfolio Sketchbook",
        image: "/images/projects/portfolio-book.png",
      },
    ],
  },
  {
    name: "Design",
    pieces: [
      {
        id: "aeon",
        title: "aeon billboard",
        image: "/images/projects/aeon/billboard-chain.png",
        question: "What if a wearable felt like jewelry, not technology?",
      },
      {
        id: "triton",
        title: "Triton Trading Group",
        image: "/images/projects/triton-trading/recruitment-schedule.webp",
        question:
          "How do you make a student club the one everyone wants to join?",
      },
      {
        id: "brisbane-2032",
        title: "Brisbane 2032",
        image: "/images/projects/brisbane-2032.png",
        question: "What could Brisbane 2032 look like as an Olympic identity?",
      },
      {
        id: "scot-scoop",
        title: "Scot Scoop logo",
        image: "/images/projects/scot-scoop/final-logo.png",
      },
    ],
  },
];

const ALL = GROUPS.flatMap((group) => group.pieces);

/** What's on the turn, in order, starting straight on: each project with a question, then a painting or two. */
// Paintings sit where I face furthest left or right (where Past and Future show), so every project
// lands where its question and link can show.
const ON_THE_TURN = [
  "leaving-the-nest",
  "aeon",
  "brisbane-2032",
  "and-child",
  "portrait-mode",
  "ride-or-die",
  "tiger-daughter",
  "methis",
  "plore",
  "untitled",
  "scral",
  "chirpet",
  "teething",
  "tabl",
  "girl-dinner",
  "blue-floral-portrait",
  "chopsticks",
  "momdonna",
  "secretaryat",
  "triton",
];
/** Under "ohashi" while a project is on my head: its one-line description from the site, and its page. */
const ABOUT: Record<string, { description: string; href: string }> = {
  plore: {
    description:
      "A weekly bucket list of real-world challenges for your friend group.",
    href: "/projects/plore",
  },
  scral: {
    description:
      "A public archive of writing, prompted by hand-curated pictures.",
    href: "/projects/scral",
  },
  chirpet: {
    description:
      "A sky of paper birds that hear the room: talk or play music, and the flock answers.",
    href: "/projects/chirpet",
  },
  methis: {
    description: "Cross-literary annotation and connections.",
    href: "/projects/methis",
  },
  secretaryat: {
    description:
      "Task tracker where every task is a horse — finish one, and it runs off the screen.",
    href: "/projects/secretaryat",
  },
  tabl: {
    description:
      "A desktop studio table for creative projects — papers, stickies, and sketchbooks arranged on wood.",
    href: "/projects/tabl",
  },
  aeon: {
    description:
      "Product design and creative direction — speculative wearable and full Firefly campaign in under 6 hours.",
    href: "/graphic-design/aeon",
  },
  "brisbane-2032": {
    description:
      "Production case study for UCSD Adwave — Olympic identity concept for Brisbane 2032.",
    href: "/graphic-design/brisbane-2032",
  },
  triton: {
    description:
      "Grew TFG to 1,600+ followers and 300+ applications — with 250K monthly views and a 3,400% lift in social reach.",
    href: "/graphic-design/triton-finance-group",
  },
};

const PIECES = ON_THE_TURN.map((id) =>
  ALL.find((piece) => piece.id === id),
).filter((piece): piece is Piece => !!piece);

/** The small label over Past and Future. */
const LABEL = "font-display text-base text-zinc-500 italic";

/** In my face, straight on. */
const PRESENT: Words[] = [
  {
    text: "Present",
    className: "mb-[0.9em] font-display text-zinc-500 italic",
  },
  {
    text: "I'm a product designer bringing whimsy to tech and building brands, communities, experiences.",
    className: "mb-[0.4em]",
  },
  { text: "Studying Cognitive Science Design @ UC San Diego" },
  { text: "VP Marketing @ Women in Tech" },
  { text: "Brand & Growth @ RAIN and Stēle" },
  { text: "Community @ Adobe Ambassador" },
  {
    text: "get in my head ↗",
    href: "https://methis.shiyoohashi.com/portfolio",
    className: "mt-[0.9em] text-[0.8em]",
  },
];

/**
 * The homepage's first screen: my head, turning with the mouse, with my work projected onto it;
 * "shiyo" and the question a project answers on one side, "ohashi" and what it is on the other.
 * Facing left shows my past, straight on my present (in my face), facing right my future.
 */
export function HomeRotation() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className={cn(
        "relative z-40 flex min-h-[100svh] flex-col items-center justify-center gap-8 overflow-hidden px-6 py-20 sm:flex-row sm:gap-0 sm:py-0",
        SITE_SURFACE,
      )}
    >
      <h1 id="hero-heading" className="sr-only">
        Shiyo Ohashi
      </h1>
      <HeadRotation
        className="w-[min(88vw,64svh)] sm:w-[min(94vw,84svh,940px)]"
        projections={PIECES.map((piece) => piece.image)}
        glows={PIECES.map((piece) => piece.glow ?? 0.5)}
        /* My name either side of my head, its line level with the middle; on a phone, above and below it. */
        leftClassName="order-first sm:top-1/2 sm:left-[4vw]"
        rightClassName="sm:top-1/2 sm:right-[4vw] sm:items-end"
        left={<span className={NAME}>shiyo</span>}
        right={<span className={NAME}>ohashi</span>}
        leftNotes={PIECES.map((piece) =>
          piece.question ? (
            <p
              key={piece.id}
              className="font-display text-base leading-snug text-balance text-zinc-900 sm:text-lg"
            >
              {piece.question}
            </p>
          ) : undefined,
        )}
        /* Opens a little turned to the right, on And Child, and follows the mouse from there. */
        openAt={2.3}
        face={PRESENT}
        past={
          <div>
            <p className={LABEL}>Past</p>
            <ul className="mt-1 space-y-0.5 font-sans text-sm leading-snug text-zinc-900">
              <li>Editorial cartoons &amp; journalism</li>
              <li>Marketing &amp; community — Triton Finance Group</li>
              <li>A childhood spent reading, writing &amp; painting</li>
            </ul>
          </div>
        }
        future={
          <div className="font-sans text-sm leading-snug text-zinc-900 sm:text-right">
            <p className={LABEL}>Future</p>
            <p className="mt-1 text-pretty text-zinc-600">
              Based in SF &amp; SD, looking for roles in:
            </p>
            <ul className="mt-1 space-y-0.5">
              <li>Product &amp; Experience Design</li>
              <li>Community &amp; Ecosystem Building</li>
              <li>Creative Direction</li>
            </ul>
          </div>
        }
        rightNotes={PIECES.map((piece) => {
          const about = ABOUT[piece.id];
          if (!about) return undefined;
          return (
            <div
              key={piece.id}
              className="text-xs leading-relaxed text-zinc-600"
            >
              <p className="text-pretty">{about.description}</p>
              <Link
                href={about.href}
                className="mt-3 inline-block text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900"
              >
                See {piece.title} →
              </Link>
            </div>
          );
        })}
      />
      {/* How to reach me, on the first screen: under my head on a computer, last on a phone. */}
      <HomeContactLinks className="justify-center sm:absolute sm:bottom-6 sm:left-1/2 sm:-translate-x-1/2" />
    </section>
  );
}
