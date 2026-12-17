import { type CaseStudy } from "@/types/caseStudy";

const IMG = "/images/projects/scral";

/**
 * scral. The written copy is Shiyo's, moved over from the earlier scral page:
 * its section titles are the headlines here. Every todo(...) is something the
 * template asks for that the old page didn't have.
 */
export const SCRAL_CASE_STUDY: CaseStudy = {
  slug: "scral",
  hero: {
    eyebrow: "scral · Design & development",
    question: "What does it mean to be human?",
    skills: ["Product design", "Brand & type design", "Full-stack development", "Trust & safety"],
    cover: {
      src: `${IMG}/intro.webp`,
      alt: "scral's intro screen: the Lascaux horse above the words what does it mean to be human? to weep, to mend, to scrawl.",
    },
  },
  overview: {
    name: "scral",
    definition: "An archive of pictures that hold a feeling, and a place to put that feeling into words.",
    origin: "We've lost the art of writing ourselves, for ourselves.",
    problem: "Feeds reward reacting fast. There are few places that ask you to slow down with one picture and put what you see into words.",
    howItWorks: [
      "Look at a hand-picked picture",
      "Write what you see before reading its story",
      "Publish it, keep it private, or come back later",
    ],
  },
  facts: {
    role: "Design & development",
    timeline: "2026",
    outcome: "Live at scral.app, built with Next.js and Supabase",
  },
  metrics: [],
  acts: [
    {
      title: "Discovery",
      chapters: [
        {
          label: "The question",
          headline: "what does it mean to be human?",
          takeaway:
            "scral opens with that question, under a horse from the Lascaux cave paintings: a picture someone left on a wall, still being looked at.",
          body: [
            "Below it, the verbs keep changing: to weep, to mend, to wonder. The line always ends on “to scrawl,” with the logo as its s.",
            "scral is a play on two words. Scrawl: to write by hand, in a hurry. Scroll: to scroll past, or the writing implement. It also brings to mind to scrap and to brawl, very human elements to me.",
          ],
          listen: { label: "Inspired by Drag Path by Twenty One Pilots", spotifyTrack: "0TlcczkVTGpinpkGJpT81L" },
          media: [
            {
              src: `${IMG}/lascaux-horse.webp`,
              alt: "A red horse with a black head and legs, painted on a cave wall",
              width: 646,
              height: 531,
            },
          ],
        },
        {
          label: "Writers",
          headline: "Watching the first writers",
          takeaway: "The first writers show whether people will write before they read a picture's story.",
          body: [
            "What I'm watching for: whether people write before reading, how long they stay with one picture, and whether they come back for another.",
          ],
        },
      ],
    },
    {
      title: "Design",
      chapters: [
        {
          label: "The archive",
          headline: "Look",
          takeaway:
            "The front page is the archive: paintings, photographs, film stills and printed pages. All images are hand-curated and open source, from museum galleries.",
          body: [
            "The layout is white and quiet, simplistic by design. Under many pictures is the start of something someone wrote, so the writing is part of browsing.",
          ],
          media: [
            {
              src: `${IMG}/archive.webp`,
              alt: "The scral archive: this week's prompt above a spacious grid of pictures, many with a line of writing beneath",
            },
          ],
        },
        {
          label: "Writing",
          headline: "Write before you know",
          takeaway:
            "Knowing the history of a picture changes what you see in it. So a picture’s backstory starts folded away, with a line inviting you to write what you see first.",
          body: [
            "You can still open it whenever you like.",
            "A response can be a line, a poem, a scene or a whole story. Publish it, keep it as a private note, or save a draft for later.",
          ],
          media: [
            {
              src: `${IMG}/image.webp`,
              alt: "A picture page: a 1903 print of a loaf of bread beside its credits, a link to its backstory and a large space to write",
              caption: "Scottish Champion Batch, from Owen Simmons's The Book of Bread, 1903.",
            },
          ],
        },
        {
          label: "Weekly prompt",
          headline: "One prompt a week",
          takeaway: "Each week features one picture or a pair, often with a question.",
          body: [
            "Other people’s responses stay folded until you’ve written your own or chosen to just read. It’s a nudge, not a lock, so your answer doesn’t start as an echo of someone else’s.",
          ],
          media: [
            {
              src: `${IMG}/this-week.webp`,
              alt: "A weekly pair: a Depression-era photograph beside a print of a loaf of bread, with the question What is your humble bread that rises to satiate your hunger?",
            },
          ],
        },
        {
          label: "Collections",
          headline: "Keep, and come back",
          takeaway: "Pictures and writing can be saved together in collections.",
          body: [
            "If you return to a picture four or more weeks after saving it, scral asks you to look again: what do you notice now?",
          ],
        },
        {
          label: "Identity",
          headline: "A mark and a typeface",
          takeaway: "The logo is a single stroke that swells and thins into an s.",
          body: [
            "The whole site is set in Scral Serif, a blend of two open-source typefaces, Crimson Text and Tinos. This portfolio's headings use it too.",
          ],
          media: [
            {
              src: "/images/notebook/scral.webp",
              alt: "scral notes and sketches: lists of feelings, notes on what it means to be human, and S lettermark explorations",
              width: 1383,
              height: 1182,
              caption: "From the notebook: the first S marks",
            },
            { src: `${IMG}/mark.webp`, alt: "The scral logo: a black calligraphic s drawn as one slanted stroke", width: 1536, height: 1024 },
            {
              src: `${IMG}/scral-serif.webp`,
              alt: "Scral Serif compared line by line with its sources, Crimson Text and Tinos",
              width: 2033,
              height: 997,
              caption: "Scral Serif, in black, between its two sources",
            },
          ],
        },
        {
          label: "Trust",
          headline: "Under the quiet",
          takeaway: "People trust scral with private writing and artists’ work. Much of the build went into protecting both.",
          cards: [
            {
              label: "Private means private",
              text: "Access rules live in the database, on every table, so a private note stays private even if someone skips the interface and calls the API directly. Automated tests check this across accounts.",
            },
            {
              label: "Credit comes first",
              text: "A picture can't be published without a rights record. Every picture has a removal request link that doesn't need an account.",
            },
            {
              label: "Tools for curators",
              text: "Curators add pictures, schedule weekly prompts, and handle reports and removal requests inside scral.",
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
          headline: "A quiet place that's live",
          takeaway: "scral is live at scral.app: a working archive where anyone can look, write, and keep or publish what they wrote.",
          body: [
            "The archive, the writing flow and the safety tools are all built and running, so the next step is learning from real writers rather than building more.",
          ],
        },
        {
          label: "Next steps",
          headline: "Finding scral's regular writers",
          takeaway: "Next I'd invite a small group to write every week and see which pictures pull the most out of them.",
          body: ["The open question is whether people come back. I'd track second visits and second responses before adding anything new."],
        },
      ],
    },
  ],
  links: [
    { label: "Visit scral.app", href: "https://scral.app", note: "The live archive." },
    {
      label: "Horse photo",
      href: "https://commons.wikimedia.org/wiki/File:Cave_painting,_Anthropos_(2).jpeg",
      note: "DaBler, Wikimedia Commons, public domain.",
    },
  ],
  credits:
    "Horse: Lascaux cave painting, reproduction in the Anthropos Pavilion, Moravian Museum, Brno. Pictures and writing in the screenshots belong to their creators and are credited on scral.",
};
