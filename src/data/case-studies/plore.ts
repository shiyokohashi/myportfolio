import { type CaseStudy } from "@/types/caseStudy";

/** Screens and photos from the team's plore site. */
const SITE = "https://plore-ivory.vercel.app";

/**
 * plore. Facts, numbers and quotes come from the team's own site
 * (plore-ivory.vercel.app). Every todo(...) is copy for Shiyo to write.
 */
export const PLORE_CASE_STUDY: CaseStudy = {
  slug: "plore",
  hero: {
    eyebrow: "plore · COGS 123 Social Computing",
    question: "What if your phone got your friends out the door instead of keeping them on their screens?",
    skills: ["Concept & ideation", "User research", "Playtesting", "Survey design", "Presenting"],
    cover: { src: "/images/home-selected/plore.webp", alt: "The plore site: the plore name beside three phone screens" },
  },
  overview: {
    name: "plore",
    definition: "A weekly bucket list of real-world challenges for your friend group.",
    origin: "plore started from TikTok's 24-hour challenge lists: friends daring each other to do a pile of small, silly things in a day. I wanted that energy to last longer than one video, and to happen with the people you actually see.",
    problem: "Friend groups want more time together, but everyone runs on a different schedule. Social apps are built for posting after the fact, not for getting people out in the first place.",
    howItWorks: [
      "Every Monday the crew gets a list of challenges",
      "Finish one with photo proof and tag who was there",
      "Points, crew standings and a season recap",
    ],
  },
  facts: {
    role: "Initial ideation and concepts, research, slides and the final presentation",
    team: [
      { name: "Thayer Bernier", role: "Prototypes, research, slides" },
      { name: "Adwin Sujin", role: "Research, slides" },
    ],
    timeline: "One quarter",
    outcome: "A working phone prototype, playtested twice with the class",
  },
  metrics: [
    {
      value: "23",
      label: "Survey responses",
      note: "From players across two class playtests: 12 after the first, 11 after the second.",
    },
    {
      value: "11 of 11",
      label: "Found it easy to understand",
      note: "In the second playtest, after we rewrote the quest rules. 8 of 12 did the first time.",
    },
    {
      value: "15 min",
      label: "Live playtest",
      note: "Crews of three to five raced around York Hall finishing photo quests.",
    },
  ],
  acts: [
    {
      title: "Discovery",
      chapters: [
        {
          label: "The setting",
          headline: "Built for small crews of friends",
          takeaway: "plore is for small groups of friends who want more time together but can't line up their weeks.",
          body: ["Most plans die in the group chat. A shared list with a reason to finish it, and a little competition, gives a crew something to do together without someone having to organize it."],
          media: [
            { src: `${SITE}/img/tiktok-1.jpg`, alt: "A TikTok 24-hour challenge list", caption: "The inspiration: TikTok's 24-hour challenge lists." },
            { src: `${SITE}/img/tiktok-2.jpg`, alt: "Another TikTok challenge list" },
          ],
        },
        {
          label: "Ideation",
          headline: "From a receipt to a weekly list",
          takeaway: "We chose weekly challenges for friend groups because a week is long enough to fit around real schedules and short enough to keep the pressure on.",
          points: [
            "Brainstorms, paper sketches and early concepts, including two mascots and a receipt app",
            "Chose weekly challenges for friend groups, set the look and pitched it in Phase 1",
            "An early version printed your week like a receipt; that became plore's season recap",
          ],
          media: [
            { src: `${SITE}/img/ideation-notes.jpg`, alt: "Brainstorm notes" },
            { src: `${SITE}/img/ideation-sketch.jpg`, alt: "Paper sketches of early screens" },
            { src: `${SITE}/img/moodboard.jpg`, alt: "The moodboard" },
            { src: `${SITE}/img/receipts.jpg`, alt: "The receipt concept" },
          ],
        },
      ],
    },
    {
      title: "Design",
      chapters: [
        {
          label: "The weekly list",
          headline: "A list made for each crew",
          takeaway: "Challenges fit each crew because they're built from how adventurous the group wants to be and how busy their week is.",
          body: [
            "Challenges are generated from the crew's modes, craziness and workload. Players can reroll, pull from a challenge bank, or write their own.",
          ],
          media: [
            { src: `${SITE}/img/app-build.jpg`, alt: "Building the week's challenges", phone: true },
            { src: `${SITE}/img/app-home.jpg`, alt: "The home screen with this week's challenges", phone: true },
          ],
        },
        {
          label: "Proof, together",
          headline: "Proof you did it, together",
          takeaway: "Tagging friends pays everyone, so doing a challenge together is always worth more than doing it alone.",
          body: [
            "A challenge is finished with a photo, from the live camera or an upload. Everyone tagged in it earns the XP.",
          ],
          media: [{ src: `${SITE}/img/app-capture.jpg`, alt: "Taking a photo to finish a challenge", phone: true }],
        },
        {
          label: "Crew and memories",
          headline: "A season worth finishing",
          takeaway: "Weekly winners, awards and a season recap give a crew a reason to come back next week.",
          body: [
            "Weekly winners, a season crown and awards like MVP, Social Butterfly and Touched Grass. Memories keeps a polaroid archive, leveled achievements, and a season recap video and card.",
          ],
          media: [
            { src: `${SITE}/img/app-crew.jpg`, alt: "Crew standings", phone: true },
            { src: `${SITE}/img/app-memories.jpg`, alt: "The memories archive", phone: true },
            { src: `${SITE}/img/app-recap.jpg`, alt: "The season recap", phone: true },
          ],
        },
        {
          label: "Prototyping session",
          headline: "plore, played live",
          takeaway: "The live session tested whether crews understood the rules and would race to finish quests with no one explaining them.",
          points: [
            "Players scanned a QR code and found their crew by team color",
            "Every approved photo earned XP, and surprise flash quests paid a bonus",
            "A Wizard-of-Oz “AI referee”: photos were approved by hand or with Claude, and rejects came back with a reason",
            "Some quests needed the whole crew in the shot; a crew earned a bonus once every member contributed",
          ],
        },
      ],
    },
    {
      title: "Impact",
      chapters: [
        {
          label: "What testing showed",
          headline: "Easy to understand, harder to keep playing",
          takeaway: "The second round showed plore was easy to pick up, but liking it in class didn't mean people would play it with their own friends.",
          stats: [
            { value: "8 of 12 → 11 of 11", label: "Rated it easy to understand", note: "Playtest 1 (12 responses), then playtest 2 (11)." },
            { value: "10 of 12 → 6 of 11", label: "Would use it with their own friends", note: "In class it worked as an event. Outside it, real schedules got in the way." },
            { value: "23", label: "Responses across both playtests" },
          ],
          quotes: [
            { text: "maybe if i am too much behind i would also become discouraged", source: "Playtest survey, on the leaderboard" },
            { text: "More ways to meet new people", source: "Playtest survey, on what they wanted" },
          ],
        },
        {
          label: "What we changed",
          headline: "Clearer quests, fewer questions",
          takeaway: "The biggest change was making every quest say exactly what the photo has to show, so no one had to ask whether it counted.",
          points: [
            "Each quest now lists exactly what the photo has to show",
            "Rejected photos come back with a reason",
            "Individual tasks sit alongside group ones, so anyone can score for the crew on their own time",
            "Standings compare within one crew and reset every week",
          ],
        },
        {
          label: "Next steps",
          headline: "Does a crew keep playing on its own?",
          takeaway: "plore worked as an event; the open question is whether one crew keeps playing on its own without a room full of other crews.",
          body: ["Next I'd hand plore to a few real friend groups for a full season, with no class around them, and watch which weeks they drop off and why."],
        },
      ],
    },
  ],
  links: [
    { label: "The plore site", href: SITE, note: "The full project, with the live prototype." },
    { label: "Final slides", href: "https://docs.google.com/presentation/d/1aaJ7dbWDueXS_MFhtFFUm9scIGgZrj3nq2q3haYEG3s/edit", note: "The presentation deck." },
    { label: "Source code", href: "https://github.com/f1ip/plore", note: "The app and the live classroom version." },
  ],
  credits: "Group 4 · COGS 123 Social Computing · Thayer Bernier, Shiyo Ohashi, Adwin Sujin",
};
