import type { PortfolioWork } from "@/types/portfolio";

/** Product design — the /projects archive. Branding work lives in graphic-design.ts. */
const ALL_PROJECTS: PortfolioWork[] = [
  {
    slug: "plore",
    title: "plore",
    summary: "A weekly bucket list of real-world challenges for your friend group.",
    description: ["A weekly bucket list of real-world challenges for your friend group."],
    role: "Ideation, research & presentation",
    tags: ["Mobile", "Social computing", "Research"],
    thumbnail: "/images/home-selected/plore.webp",
    mediaAspect: { width: 1280, height: 800 },
    externalUrl: "https://plore-ivory.vercel.app/",
    // The page itself is CaseStudyPage with src/data/case-studies/plore.ts.
    sections: [],
  },
  {
    slug: "scral",
    title: "scral",
    summary:
      "A public archive of writing, prompted by hand-curated pictures.",
    description: [
      "scral is a hand-picked archive of pictures. Look at one, write what it holds for you, then read what others noticed.",
    ],
    year: "2026",
    role: "Design & development",
    tags: ["Web", "Product", "Writing", "Type"],
    color: "#8a3f24",
    thumbnail: "/images/projects/scral/intro.webp",
    mediaAspect: { width: 2880, height: 1800 },
    externalUrl: "https://scral.app",
    detailLayout: "editorial",
    // The page itself is ScralCaseStudy.
    sections: [],
  },
  {
    slug: "methis",
    title: "Methis",
    summary:
      "Cross-literary annotation and connections.",
    description: [
      "Methis turns saved screenshots, links and notes into stars. Drag one onto another to connect them, and write why on the line.",
    ],
    year: "2026",
    role: "Design & development",
    tags: ["Web", "Product"],
    color: "#1c1c1e",
    thumbnail: "/images/projects/methis/constellation.webp",
    mediaAspect: { width: 1920, height: 1200 },
    externalUrl: "https://methis.shiyoohashi.com/demo",
    detailLayout: "editorial",
    sections: [],
  },
  {
    slug: "secretaryat",
    title: "Secretaryat",
    summary:
      "Task tracker where every task is a horse — finish one, and it runs off the screen.",
    description: [
      "Secretaryat turns a to-do list into a pasture. Each task shows up as a horse in the field; when you check it off, the horse runs out of frame.",
    ],
    year: "2026",
    role: "Product design & development",
    tags: ["Desktop", "Product"],
    color: "#6b7c4c",
    thumbnail: "/videos/secretaryat.mp4",
    thumbnailCrop: true,
    videoCropScale: 1.03,
    mediaAspect: { width: 1280, height: 884 },
    detailLayout: "editorial",
    liveDemo: {
      src: "/apps/secretaryat/index.html?demo=1&page=1",
      title: "Secretaryat",
      description:
        "Add a task and a horse wanders into the field. Check it off and it runs away. Your tasks stay in this browser.",
      width: 880,
      height: 648,
    },
    sections: [
      {
        title: "Product demo",
        description:
          "Add a task, watch a horse appear in the field, then check it off and see it run off screen.",
        layout: "full",
        items: [
          {
            video: "/videos/secretaryat.mp4",
            width: 1280,
            height: 884,
            cropVideo: true,
            videoCropScale: 1.03,
          },
        ],
      },
      {
        title: "Horse sprites",
        description:
          "Adobe Firefly generated the horse stills and walk/gallop cycles — then cleaned into sprite sheets for the in-app pasture animations.",
        layout: "full",
        items: [
          {
            image: "/images/projects/secretaryat/firefly-sprites.png",
            width: 1024,
            height: 546,
          },
        ],
      },
    ],
  },
  {
    slug: "graduaid",
    title: "Graduaid",
    summary:
      "A UCSD degree planner that validates every course placement against real prerequisites and quarter offerings — before registration.",
    description: [
      "A UCSD degree planner that validates every course placement against real prerequisites and quarter offerings — before registration.",
    ],
    year: "2026",
    role: "Product design & development",
    tags: ["Web", "UX", "Education", "Product"],
    color: "#3b82f6",
    thumbnail: "/videos/graduaid-walkthrough.mov",
    mediaAspect: { width: 16, height: 9 },
    externalUrl: "https://graduaid.vercel.app/",
    detailLayout: "editorial",
    sections: [],
  },
  {
    slug: "deskkeeper",
    title: "Deskkeeper",
    summary: "Desktop file review app for sorting downloads, screenshots, and loose files.",
    description: [
      "Deskkeeper is a macOS-style utility for clearing a messy desktop — preview a file, decide in seconds, and move on without opening Finder or digging through folders.",
      "Files, folders, and a review queue each get their own tab. The main view shows a large preview with metadata, plus quick actions to skip, trash, or mark for review.",
      "A folder carousel at the bottom keeps context visible — recent collections, labeled stacks, and blank slots for things you'll sort later.",
    ],
    year: "2026",
    role: "Design & development",
    tags: ["Desktop", "Product"],
    color: "#78716c",
    thumbnail: "/videos/deskkeeper.mov",
    thumbnailCrop: true,
    videoCropScale: 1.03,
    mediaAspect: { width: 2314, height: 1558 },
    detailLayout: "editorial",
    sections: [
      {
        title: "App icon",
        layout: "narrow",
        items: [
          {
            image: "/images/projects/deskkeeper/icon.png",
            width: 1024,
            height: 1024,
          },
        ],
      },
      {
        title: "Product demo",
        description:
          "Preview files, sort into folders, and clear a messy desktop without leaving the app.",
        layout: "full",
        items: [
          {
            video: "/videos/deskkeeper.mov",
            width: 2314,
            height: 1558,
            cropVideo: true,
            videoCropScale: 1.03,
          },
        ],
      },
    ],
  },
  {
    slug: "chirpet",
    title: "Chirpet",
    summary: "A sky of paper birds that hear the room: talk or play music, and the flock answers.",
    description: [
      "Chirpet is a sky of paper birds that hear the room. Talk, or play some music, and they answer: the flock grows with the music, crowds in on a beat drop, and drifts off again as the room quiets.",
      "Each voice can get its own bird, up to four. When two people talk back and forth, their birds fly side by side. It all runs in the browser: the sound is never stored or sent.",
    ],
    year: "2026",
    role: "Design & development",
    tags: ["Web", "Audio", "Generative", "macOS"],
    color: "#a9c6dc",
    thumbnail: "/images/projects/chirpet/listening.mp4",
    mediaAspect: { width: 1280, height: 800 },
    detailLayout: "editorial",
    sections: [
      {
        title: "Day and night",
        description:
          "By day the birds fly a pale blue sky. Night mode turns it soft black: the birds glow white, and each leaves a faint trace of where it has been.",
        layout: "wide",
        itemsLayout: "grid",
        items: [
          { title: "Day", image: "/images/projects/chirpet/day.webp", width: 1600, height: 1000 },
          { title: "Night", image: "/images/projects/chirpet/night.webp", width: 1600, height: 1000 },
        ],
      },
      {
        title: "Mood",
        description:
          "When it's quiet, the sky drifts through four blues. Music moves it along a real sunset, from blue through lavender and pink to orange; the livelier and more major the song, the further it goes. Dark, driving music in a minor key pulls it toward wine instead. Each change takes about ten seconds, and the birds take on more of the sky's color as it warms.",
        layout: "wide",
        items: [
          { title: "Sky colors by mood, from Chirpet's own palette", image: "/images/projects/chirpet/mood-colors.webp", width: 1760, height: 330 },
        ],
      },
      {
        title: "The flock",
        description:
          "Seven birds: a blackbird, a starling, a fork-tailed blackbird, a house martin, a brown swallow, a red-throated swallow and a sooty swift. Each is cut into wings, tail and head so it can fold and flap; a small studio page does the cutting, and lets me check and adjust it.",
        layout: "wide",
        items: [{ image: "/images/projects/chirpet/flock.webp", width: 1680, height: 640 }],
      },
      {
        title: "Plumage",
        description:
          "One warm lamp hangs where the mouse is, and wanders when it's left alone. Three pictures beside each bird's artwork describe its relief, where it's glossy and where it's smooth, so the feathers catch the light. The lighting is modelled on Matthieu Fuller's [Relief](https://sojs.dev/Relief/).",
        layout: "wide",
        items: [
          { title: "Artwork, relief, gloss and smoothness", image: "/images/projects/chirpet/maps.webp", width: 1760, height: 420 },
        ],
      },
      {
        title: "How it listens",
        layout: "contained",
        descriptionGroups: [
          {
            heading: "What the room does → what the birds do",
            entries: [
              { title: "Quiet", description: "Three birds drift." },
              { title: "Music", description: "More birds fly in from the sides as it gets louder and busier, about 20 at most." },
              { title: "A beat drop", description: "Roughly 10 to 50 guests arrive at once, depending on how hard it hits, then drift off as the music calms." },
              { title: "Two people talking", description: "Their birds fly side by side, until the talking stops." },
              { title: "The mood of the music", description: "The sky moves along a sunset, from blue through lilac, pink and peach to orange; dark, intense music leans toward wine. Talk and silence rest at blue." },
            ],
          },
        ],
        items: [],
      },
    ],
  },
  {
    slug: "cursor-pet",
    title: "Cursor Pet",
    summary: "A pixel-art desktop pet that reacts when Cursor and Claude Code agents start and finish.",
    description: [
      "Cursor Pet is a floating desktop companion: an angel-winged tabby who walks while an agent is working, flies up when it needs you, and celebrates when it's done. She runs as her own Mac app, so she stays on screen after Cursor closes.",
      "She listens to Cursor and Claude Code hooks. With several sessions at once she flies if any of them needs you, walks if any is working, and celebrates when the last one finishes. Between jobs she idles, then curls up to sleep.",
      "A second pet, Bat Pet, is a black-and-white bat-winged cat who reads the same status and reacts alongside her. Both have a cloud home to park on.",
    ],
    year: "2026",
    role: "Design & development",
    tags: ["Desktop", "Pixel art", "Electron", "AI tools"],
    color: "#c9b8a4",
    thumbnail: "/images/projects/cursor-pet/both-cats-cloud.png",
    thumbnailFit: "contain",
    detailLayout: "editorial",
    sections: [
      {
        title: "Two cats",
        description: "The tabby with angel wings is the original; Bat Pet runs as her own app next to her.",
        layout: "wide",
        itemsLayout: "grid",
        items: [
          { title: "Cursor Pet — angel wings", image: "/images/projects/cursor-pet/cat-idle.png", width: 468, height: 388 },
          { title: "Bat Pet — bat wings", image: "/images/projects/cursor-pet/bat-idle.png", width: 512, height: 376 },
        ],
      },
      {
        title: "The cloud",
        description:
          "Her home. Drop her on it and she parks there instead of roaming, and goes wherever the cloud goes. It's painted in code: five soft lobes lit from the upper left, with a flat underside.",
        layout: "narrow",
        items: [{ image: "/images/projects/cursor-pet/cloud.webp", width: 1048, height: 620 }],
      },
      {
        title: "How she reacts",
        layout: "contained",
        descriptionGroups: [
          {
            heading: "Agent event → what she does",
            entries: [
              { title: "Prompt submitted, tool running", description: "Walks." },
              { title: "Needs your approval", description: "Flies up — “run!”, with a count when several sessions are waiting." },
              { title: "Finished", description: "Celebrates, then idles and falls asleep." },
              { title: "Error", description: "Looks surprised, then idles." },
            ],
          },
        ],
        items: [],
      },
      {
        title: "Pixel sheets",
        description:
          "Every animation is a strip of square frames: idle, walk, sleep, happy, surprised, prepare to jump, fly up and celebrate. Bat Pet's sprites were cut from her sheet and redrawn as 2×2-pixel art.",
        layout: "wide",
        itemsLayout: "grid",
        items: [
          { title: "Cursor Pet — sprite reference", image: "/images/projects/cursor-pet/sprite-reference.webp", width: 1600, height: 2041 },
          { title: "Bat Pet — sheet", image: "/images/projects/cursor-pet/bat-sheet.webp", width: 1122, height: 1402 },
        ],
      },
    ],
  },
  {
    slug: "tabl",
    title: "tabl",
    summary:
      "A desktop studio table for creative projects — papers, stickies, and sketchbooks arranged on wood.",
    description: [
      "tabl is a macOS app for keeping creative work visible. Instead of burying files in folders, everything lives on a studio table you can rearrange like a real desk.",
      "Open tabl and drop in papers, sticky notes, index cards, and a sketchbook. Finished work tucks into a folder on the side. Persistence stays local, so the table is yours alone until you clear it.",
      "Built with Electron, React, and a small motion layer — meant to feel quiet and tactile, not like another project-management dashboard.",
    ],
    year: "2026",
    role: "Design & development",
    tags: ["Desktop", "App", "Electron"],
    color: "#8b6914",
    thumbnail: "/images/projects/tabl.png",
    mediaAspect: { width: 1600, height: 1000 },
    detailLayout: "editorial",
    sections: [
      {
        title: "The table",
        description:
          "A wood desk surface holds your active work — sketchbooks, loose papers, and notes you can drag around freely.",
        layout: "full",
        items: [
          {
            image: "/images/projects/tabl/ui-main.png",
            width: 1600,
            height: 1000,
          },
        ],
      },
      {
        title: "App icon",
        description:
          "Warm wood grain and a simple mark — closer to a desk object than a SaaS logo.",
        layout: "narrow",
        items: [
          {
            image: "/images/projects/tabl/icon-card.png",
            width: 1024,
            height: 1024,
          },
        ],
      },
      {
        title: "Objects on the desk",
        description:
          "Sketchbooks, paper, and finished folders are first-class objects — not rows in a list.",
        layout: "wide",
        items: [
          {
            image: "/images/projects/tabl/sketchbook-v2.png",
            width: 735,
            height: 588,
          },
          {
            image: "/images/projects/tabl/folder-finished.png",
            width: 512,
            height: 512,
          },
          {
            image: "/images/projects/tabl/paper.png",
            width: 400,
            height: 520,
          },
        ],
      },
    ],
  },
  {
    slug: "imployed",
    title: "Imployed",
    summary:
      "Career discovery site — browse 1,700+ roles by industry or personalize by salary and interests.",
    description: [
      "Most students and early-career job seekers know a handful of job titles — doctor, lawyer, engineer — but not the full breadth of roles that exist within an industry or match their skills.",
      "Imployed is a career exploration site I designed to make that invisible landscape visible. Users can browse featured roles by sector, filter by minimum salary and interest tags, and drill into detailed career pages with day-to-day tasks, skills to build, and honest tradeoffs.",
      "The goal was a calm, editorial browsing experience — more magazine than job board — that rewards curiosity over urgency.",
    ],
    year: "2026",
    role: "Product design & development",
    tags: ["Web", "UX", "Careers"],
    color: "#c45c42",
    thumbnail: "/videos/imployed.mp4",
    thumbnailCrop: true,
    videoCropScale: 1.03,
    mediaAspect: { width: 1280, height: 868 },
    externalUrl: "https://imployed.vercel.app/",
    detailLayout: "editorial",
    sections: [
      {
        title: "Homepage",
        description:
          "A screen recording of the landing experience — the terracotta wordmark, industry directory, and featured role grid that greet new visitors before they search or personalize.",
        layout: "full",
        items: [
          {
            video: "/videos/imployed.mp4",
            width: 1280,
            height: 868,
            cropVideo: true,
            videoCropScale: 1.03,
          },
        ],
      },
      {
        title: "Explore careers",
        description:
          "The entry point is a simple industry directory — Education, Finance, Government, Healthcare, and more. Each category opens a grid of featured roles with salary ranges and skill tags, so users can scan breadth before committing to a search path.",
        layout: "full",
        items: [
          {
            image: "/images/projects/imployed/explore-careers.png",
            width: 2532,
            height: 1702,
          },
        ],
      },
      {
        title: "Discover & personalize",
        description:
          "The Discover view ranks 1,700+ careers by fit. An optional sidebar lets users set a minimum salary and select interest tags — building products, healthcare, entrepreneurship — to surface roles that align with how they actually want to work.",
        layout: "full",
        items: [
          {
            image: "/images/projects/imployed/discover.png",
            width: 2538,
            height: 1708,
          },
        ],
      },
      {
        title: "Career detail",
        description:
          "Each role page goes beyond a title and salary: growth outlook, common tasks, potential downsides, skills to develop, matching interests, industries, and work style — enough context to decide whether a path is worth exploring further.",
        layout: "full",
        items: [
          {
            image: "/images/projects/imployed/career-detail.png",
            width: 2540,
            height: 1712,
          },
        ],
      },
    ],
  },
  {
    slug: "enro",
    title: "Enro",
    summary: "Hackathon build — Enro uses your phone's sensors to predict if you'll be late, then calls to get you moving.",
    description: [
      "En route. On time. Enro is a hackathon project that uses your phone's sensors to predict if you'll be late — then calls to get you moving.",
      "It reads your calendar and email to learn what you have planned, so the nudge comes before you're already behind. Less checking the time, more being on time.",
    ],
    year: "2026",
    role: "Hackathon — design & development",
    tags: ["Hackathon", "Web", "Product"],
    color: "#7aa7e8",
    thumbnail: "/videos/enro-demo-loop.mp4",
    mediaAspect: { width: 1280, height: 788 },
    externalUrl: "https://public-lemon-six-37.vercel.app/demo/#story",
    detailLayout: "editorial",
    sections: [
      {
        title: "Demo",
        description: "The logo's radar sweep opens into a sample morning: Enro reads your calendar and email to see what you have planned.",
        layout: "full",
        items: [
          {
            video: "/videos/enro-demo-loop.mp4",
            width: 1280,
            height: 788,
          },
        ],
      },
      {
        title: "The story",
        description: "The demo room walks through one commitment: leave La Jolla Crossroads by 6:00 for a 6:30 at Price Center. A forecast shows how a few minutes' delay ripples into arriving late, and the phone previews Enro's call.",
        layout: "full",
        items: [{ image: "/images/projects/enro/story.webp", width: 1920, height: 1388 }],
      },
      {
        title: "Change the moment",
        description: "Pick a staged phone signal (still, picked up, shaking, walking, outside) and see what Enro can actually conclude from it.",
        layout: "full",
        items: [{ image: "/images/projects/enro/moment.webp", width: 1920, height: 284 }],
      },
      {
        title: "Logo sketches",
        description: "En route, on time — the mark started as a clock face and became a radar sweep.",
        layout: "narrow",
        items: [
          {
            image: "/images/notebook/enro.webp",
            width: 1400,
            height: 968,
          },
        ],
      },
    ],
  },
  {
    slug: "portfolio-sketchbook",
    title: "Portfolio Sketchbook",
    summary: "Interactive sketchbook homepage — projects, art, and journalism in one spread.",
    description: [
      "An earlier portfolio concept built as an open sketchbook — one spread that holds projects, paintings, and journalism side by side, like flipping through a physical book.",
      "Handwritten section labels and a centered strip of work samples keep the layout informal and personal, while about and resume stay accessible from the margins.",
      "This site evolved from that idea: the same categories, but with the horse carousel, scroll reveal, and archive pages you see now.",
    ],
    year: "2026",
    role: "Web design",
    tags: ["Portfolio", "Interaction"],
    color: "#d6d3d1",
    thumbnail: "/videos/portfolio-sketchbook.mov",
    mediaAspect: { width: 2774, height: 1682 },
    detailLayout: "editorial",
    sections: [
      {
        title: "Sketchbook spread",
        description:
          "An interactive homepage mockup — projects, paintings, and journalism arranged like an open sketchbook with handwritten labels and a scrolling strip of work.",
        layout: "full",
        items: [
          {
            video: "/videos/portfolio-sketchbook.mov",
            width: 2774,
            height: 1682,
          },
        ],
      },
    ],
  },
];

/** The main case studies, strongest first; the same order as the homepage. */
export const MAIN_PROJECT_SLUGS = ["plore", "graduaid", "scral", "chirpet", "methis", "secretaryat"];

const rank = (slug: string) => {
  const i = MAIN_PROJECT_SLUGS.indexOf(slug);
  return i === -1 ? MAIN_PROJECT_SLUGS.length : i;
};

/** Main case studies first, then the smaller things in their own order (previous/next follow this too). */
export const PROJECTS: PortfolioWork[] = [...ALL_PROJECTS].sort((a, b) => rank(a.slug) - rank(b.slug));

/** Experiments and older builds, listed under the main work. */
export const SMALLER_PROJECTS = PROJECTS.filter((work) => !MAIN_PROJECT_SLUGS.includes(work.slug));
