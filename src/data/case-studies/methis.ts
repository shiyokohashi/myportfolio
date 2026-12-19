import { type CaseStudy, todo } from "@/types/caseStudy";

const IMG = "/images/projects/methis";
const SITE = "https://methis.shiyoohashi.com";

/**
 * Methis. The name, inspiration and logo copy is Shiyo's; how it works is
 * described from the live site. Every todo(...) is something still to fill in.
 */
export const METHIS_CASE_STUDY: CaseStudy = {
  slug: "methis",
  hero: {
    eyebrow: "Methis · Design & development",
    question: "What if the screenshots I save could connect, the way thoughts do?",
    skills: ["Product design", "Interaction design", "Brand & logo design", "Web development"],
    cover: {
      src: `${IMG}/constellation.webp`,
      alt: "Methis at night: a black sky of faint stars, with a few brighter ones joined by fine lines into a constellation",
    },
  },
  overview: {
    name: "Methis",
    definition: "A night sky for the things I save: screenshots, quotes and notes become stars, and the lines between them say why they connect.",
    origin:
      "I wanted to be able to remember and connect the screenshots I saved, and to think through them on purpose instead of letting them sink in my camera roll.",
    problem:
      "Saved screenshots pile up with no context. Weeks later I can't remember why I kept one, or what it had to do with the others.",
    howItWorks: [
      "Paste a screenshot, a link or a note",
      "Drag one thing onto another to connect them",
      "Write why they connect, right on the line",
    ],
  },
  facts: {
    role: todo("Your role, e.g. Design & development, and the tools you built it with"),
    timeline: todo("When you made it, e.g. 2026"),
    outcome: "Live at methis.shiyoohashi.com, with a sandbox anyone can try",
  },
  metrics: [],
  acts: [
    {
      title: "Discovery",
      chapters: [
        {
          label: "The name",
          headline: "Metis, thesis, and me & this",
          takeaway:
            "Methis's name was inspired by the Greek deity of wisdom, Metis, the word thesis, and a convenient combination of the words me & this.",
        },
        {
          label: "Inspiration",
          headline: "Constellations, and neurons firing",
          takeaway:
            "The site itself was inspired by constellations and neurons firing in the brain, making connections.",
          body: [
            "Up close, each star is something I saved. Zoomed out, all that's left is the shape of how they connect, like a constellation, or a thought.",
          ],
        },
      ],
    },
    {
      title: "Design",
      chapters: [
        {
          label: "Connections",
          headline: "The line is where the thinking goes",
          takeaway:
            "Connecting two things isn't enough: every line has room for the reason, so the map keeps my thinking and not just my saves.",
          body: [
            "Hold a thing and drag it onto another to draw a thread, then click the thread to write why they belong together. Things can be grouped, searched, and focused one at a time.",
          ],
          media: [
            {
              src: `${IMG}/demo-night.webp`,
              alt: "The Methis sandbox at night: quotes from William James, Emerson, Keats and Emily Dickinson joined by lines labelled with why they connect",
              caption: "The sandbox: quotes joined by lines that say why, like “attention without grabbing.”",
              width: 1920,
              height: 1200,
            },
          ],
          columns: 2,
        },
        {
          label: "Day and night",
          headline: "Two skies",
          takeaway: "Press D to switch between a night sky and a paper-white day.",
          media: [
            {
              src: `${IMG}/demo-day.webp`,
              alt: "The same Methis sandbox in day mode: black text and grey lines on white",
              width: 1920,
              height: 1200,
            },
          ],
        },
        {
          label: "Logo",
          headline: "An owl, a heart, an M",
          takeaway: "The logo is an owl head in the shape of a heart or an M.",
          media: [{ src: `${IMG}/logo.png`, alt: "The Methis logo: a black owl head shaped like a heart, or an M", width: 256, height: 256 }],
          columns: 3,
        },
      ],
    },
  ],
  links: [
    { label: "Try the demo", href: `${SITE}/demo`, note: "A sandbox: your changes stay in your browser." },
    { label: "Visit Methis", href: SITE, note: "My own sky." },
  ],
};
