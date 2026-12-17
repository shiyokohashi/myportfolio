import { todo, type CaseStudyChapter } from "@/types/caseStudy";

/**
 * The "Build" act of the featured case studies: how each one is built, the
 * design decisions that shaped it, and the notebook page it started on.
 *
 * A first draft, written from each project's own code and README. It names
 * what the code does; why a choice was made, and how the work was split, is
 * Shiyo's to say, so those spots are todo(...).
 */
export const BUILD_CHAPTERS: Record<string, CaseStudyChapter[]> = {
  plore: [
    {
      label: "How it's built",
      headline: "A prototype a whole class could play",
      takeaway:
        "plore is a React app, and its classroom version keeps a room of phones in sync through Supabase.",
      points: [
        "React 19, Vite, Tailwind and shadcn/ui. Made for phones first; on a laptop it sits in a phone-width column.",
        "Each crew's weekly list is generated from its modes, its craziness and its workload.",
        "The live round has two sides: a host page on the projector, and a play page on every phone, joined by a code.",
        "A post only counts while the round's clock runs, and the database enforces it, not the phone.",
      ],
      body: [todo("Your part in the build, and the team's: who made what.")],
    },
    {
      label: "Design decisions",
      headline: "Small rules that kept the round fair",
      takeaway: "The live round was designed for one room, fifteen minutes and a lot of phones.",
      cards: [
        {
          label: "A referee behind the curtain",
          text: "Players saw an \"AI referee\", but every photo waited in a queue until a person passed it. A rejected photo went back to the crew with a reason, so they could retake it.",
        },
        {
          label: "Late joiners even out the teams",
          text: "Anyone who joined after the teams were drawn went to the smallest one.",
        },
        {
          label: "Reactions, not comments",
          text: "Players could react to any crew's approved photo with one of five emoji. The most-reacted photo became the recap's Crowd favorite.",
        },
      ],
    },
  ],

  graduaid: [
    {
      label: "How it's built",
      headline: "Built on UCSD's own catalog",
      takeaway:
        "Graduaid's courses and requirements are pulled from UCSD's catalog by scripts and checked before they reach the planner.",
      points: [
        "React, TypeScript and Vite, with Tailwind.",
        "Scripts fetch the course catalog and the requirements for the university, all eight colleges, and every major and minor.",
        "Prerequisites from the catalog are rewritten into one format the planner can check.",
        "An audit and a smoke test run combinations of majors and colleges to catch gaps in the data.",
        "Upload a transcript and Graduaid reads the courses you've taken, using pdf.js, or Tesseract to read the text when the PDF is a scan.",
      ],
      body: [todo("How you built it: the tools you used, and what you did by hand.")],
    },
    {
      label: "Design decisions",
      headline: "Trust the plan, not a spreadsheet",
      takeaway: "Every choice was about a plan students can believe at registration.",
      cards: [
        {
          label: "Data from the source",
          text: "Requirements come from the catalog by script, not typed in by hand, so a new catalog is a re-run rather than a rewrite.",
        },
        {
          label: "Several plans side by side",
          text: "Plans live in tabs, so you can try a different major or a lighter year without losing the one you have.",
        },
        {
          label: "A weight on every quarter",
          text: "Each quarter shows how heavy it is, so an overloaded term stands out before you're in it.",
        },
      ],
    },
    {
      label: "From the notebook",
      headline: "Where it started",
      takeaway: "The first flowchart for a UCSD degree and class planner, drawn in my notebook.",
      // Small, beside the text column: a glimpse, not a spread.
      columns: 3,
      media: [
        {
          src: "/images/notebook/degree-planner.webp",
          alt: "Notebook page: degree and class planner flowchart for UCSD",
          width: 799,
          height: 1400,
        },
      ],
    },
  ],

  scral: [
    {
      label: "How it's built",
      headline: "Privacy kept by the database",
      takeaway:
        "scral is one Next.js app on one Supabase backend, and who can see what is enforced by the database itself, not just the interface.",
      points: [
        "Next.js and React on Supabase: Postgres, sign-in and storage.",
        "Row-level security: every request runs as the person signed in, or as a visitor.",
        "Database tests check privacy across accounts, the access rules and the rate limits.",
        "A curator's original goes to private storage; scral makes the web sizes and a blurred preview.",
        "Every change to the database is a versioned migration, applied the same way everywhere.",
      ],
      body: [todo("How you built it: the tools you used, and what you did by hand.")],
    },
    {
      label: "Design decisions",
      headline: "The picture comes first",
      takeaway: "The archive is built so you meet each image before its story.",
      cards: [
        {
          label: "The backstory waits",
          text: "An image's backstory stays hidden until you've written about it, or you choose to reveal it.",
        },
        {
          label: "Found images, labelled",
          text: "An image with no known creator needs a source link. It is labelled as found, and taken down on request.",
        },
        {
          label: "A name, not your name",
          text: "Profiles are pseudonymous, so people can write about a feeling without putting their real name to it.",
        },
      ],
    },
  ],

  "cursor-pet": [
    {
      label: "How it's built",
      headline: "Hooks in, a pet out",
      takeaway:
        "Agent hooks write a small status file, and a separate Mac app watches it and plays the matching move.",
      points: [
        "An Electron app, built and installed by one script, which starts it at login.",
        "A second script adds hooks for when you send a prompt, when the agent wants to run a command, and when it stops.",
        "Each hook writes the agent's state to one small file; the pet watches that file.",
        "A state machine, with its own test script, decides which move she makes and when she goes back to rest.",
      ],
      body: [todo("How you built it: the tools you used, and what you did by hand.")],
    },
    {
      label: "Design decisions",
      headline: "Present, but never in the way",
      takeaway: "She should be easy to read and impossible to trip over.",
      cards: [
        {
          label: "Her own app",
          text: "She runs apart from Cursor, so she keeps you posted after you close it.",
        },
        {
          label: "Clicks pass through",
          text: "Her window is see-through and lets your clicks through, so she never blocks what's behind her.",
        },
        {
          label: "Celebrate, then rest",
          text: "When an agent finishes she celebrates, then settles down and falls asleep, so a quiet pet means nothing needs you.",
        },
      ],
    },
  ],

  chirpet: [
    {
      label: "How it's built",
      headline: "Built with Claude, on borrowed ears",
      takeaway:
        "I built Chirpet with Claude. The listening stands on a few well-known ideas, and the sky can show its own workings.",
      points: [
        "Pitch: autocorrelation, which finds the repeat in each slice of sound.",
        "Mood: the Krumhansl–Kessler key profiles, how strongly each note of the scale belongs to a major or a minor key, judged over many seconds.",
        "Voices: WeSpeaker ResNet34, an open model from Hugging Face, tells up to four voices apart, right in the browser.",
        "Light: modelled on Matthieu Fuller's Relief.",
      ],
    },
    {
      label: "The lines",
      headline: "Show the lines",
      takeaway:
        "One switch draws the workings behind the birds, in fine white.",
      body: [
        "A string across the top shakes with the microphone, from low notes to high, with the beat above it. Every blackbird hangs from its own note on that string, and each voice leaves a line of its rise and fall, labelled with its pitch.",
      ],
      media: [
        {
          src: "/images/projects/chirpet/lines.webp",
          alt: "Chirpet with its lines showing: a string across the top from low notes to high notes, 120 beats a minute, and a voice labelled with its pitch",
          width: 1600,
          height: 1000,
        },
      ],
    },
  ],

  secretaryat: [
    {
      label: "How it's built",
      headline: "A see-through window on your desktop",
      takeaway:
        "Secretaryat is a small Electron app: a transparent pasture over your desktop, with your tasks saved on your Mac.",
      points: [
        "Electron with plain HTML, CSS and JavaScript, no framework.",
        "Transparent windows: the pasture, a stable for your horses, and one more for the moment a horse runs off.",
        "Tasks, horses and window positions are saved as files on your Mac, so they're there when you reopen it.",
        "Each new version is built by GitHub Actions into a Mac download.",
      ],
      body: [todo("How you built it: the tools you used, and what you did by hand.")],
    },
    {
      label: "Design decisions",
      headline: "Light enough to leave open",
      takeaway: "A task list you keep on screen has to stay out of the way.",
      cards: [
        {
          label: "On the desktop, not in a window",
          text: "The pasture has no frame or background, so the horses graze right on your desktop.",
        },
        {
          label: "Finishing is a moment",
          text: "Finish a task and its horse runs off across the screen, kept above your other windows until it's gone.",
        },
        {
          label: "Free, and open",
          text: "Secretaryat is free and built from its public code, so anyone can see exactly what it does.",
        },
      ],
    },
  ],
};
