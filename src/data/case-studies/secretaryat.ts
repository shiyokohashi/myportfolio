import { type CaseStudy } from "@/types/caseStudy";

const IMG = "/images/projects/secretaryat";

/**
 * Secretaryat. The written copy is Shiyo's, moved over from the earlier
 * Secretaryat page. Every todo(...) is something the template asks for that the
 * old page didn't have.
 */
export const SECRETARYAT_CASE_STUDY: CaseStudy = {
  slug: "secretaryat",
  hero: {
    eyebrow: "Secretaryat · Desktop app",
    question: "What if checking off a task felt like letting something run free?",
    skills: ["Product design", "Interaction design", "Motion & animation", "AI-assisted art", "Desktop development"],
    cover: {
      src: `${IMG}/poster.jpg`,
      alt: "Secretaryat: a task list over a green pasture with a horse in the field",
    },
  },
  overview: {
    name: "Secretaryat",
    definition: "Task tracker where every task is a horse — finish one, and it runs off the screen.",
    origin: "A to-do list usually ends in a quiet strikethrough. I wanted finishing something to feel like a small release, and a horse running out of the field felt like the right picture for it: something that was waiting, now free.",
    problem: "To-do lists pile up as text and look the same whether you've done one thing or ten. Finishing a task rarely feels like anything.",
    howItWorks: ["Add a task", "A horse appears in the field", "Check it off and it runs out of frame"],
  },
  facts: {
    role: "Product design & development",
    timeline: "2026",
    outcome: "A working desktop app — you can open it from the dock on this site",
  },
  metrics: [],
  acts: [
    {
      title: "Discovery",
      chapters: [
        {
          label: "Research",
          headline: "Lists that feel like chores",
          takeaway: "Most task apps treat finishing as bookkeeping, so the list only ever feels like what's left.",
          body: [
            "I started from how my own lists felt: long, flat, and the same at the end of a good day as a bad one. Secretaryat keeps the list but gives each task a presence, so you can see what's still waiting and feel it when it goes.",
          ],
        },
      ],
    },
    {
      title: "Design",
      chapters: [
        {
          label: "The pasture",
          headline: "Every task is a horse",
          takeaway:
            "Secretaryat turns a to-do list into a pasture. Each task shows up as a horse in the field; when you check it off, the horse runs out of frame.",
          body: ["Add a task, watch a horse appear in the field, then check it off and see it run off screen."],
          media: [
            {
              src: "/videos/secretaryat.mp4",
              alt: "Product demo: adding a task, then checking it off as the horse runs away",
              video: true,
              poster: `${IMG}/poster.jpg`,
            },
          ],
        },
        {
          label: "Horse sprites",
          headline: "Drawn, then made to move",
          takeaway:
            "Adobe Firefly generated the horse stills and walk/gallop cycles — then cleaned into sprite sheets for the in-app pasture animations.",
          media: [
            {
              src: `${IMG}/firefly-sprites.png`,
              alt: "Sprite sheets of a horse walking and galloping",
              width: 1024,
              height: 546,
            },
          ],
        },
      ],
    },
    {
      title: "Impact",
      chapters: [
        {
          label: "Results",
          headline: "A calmer way to finish",
          takeaway: "Secretaryat turns checking off a task into a moment you can see: the horse runs and the field clears.",
          body: [
            "It's a working app with a full pasture of animated horses, built from AI-generated stills cleaned into sprite sheets by hand.",
          ],
        },
        {
          label: "Next steps",
          headline: "Living with it day to day",
          takeaway: "Next I'd have a few people use it as their only to-do list for a couple of weeks.",
          body: ["The open question is whether the horses still feel good on day ten, or only on day one. I'd watch whether people keep adding tasks once the novelty wears off."],
        },
      ],
    },
  ],
  links: [],
};
