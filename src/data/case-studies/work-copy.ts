import type { WorkCopy } from "@/lib/caseStudyFromWork";

/**
 * Copy for the case studies laid out from their existing project pages: the
 * parts the old pages didn't have. A first draft, written from what each page
 * already says, to be rewritten in Shiyo's own words. No numbers, quotes or
 * results here that the old pages didn't already state.
 */
export const WORK_COPY: Record<string, WorkCopy> = {
  chirpet: {
    cover: { src: "/images/projects/chirpet/day.webp", width: 1600, height: 1000 },
    question: "What if you could watch the sound of a room?",
    problem:
      "A room's sound, who's talking and whether the music is building, is gone the moment it happens. Most audio visualizers turn it into bars and waves: accurate, but nothing you'd want to watch for long.",
    howItWorks: ["Open the microphone", "Talk, or play some music", "The flock answers"],
    outcome: "Live on this site's homepage, and on the Mac as a desktop background and screen saver",
    research: {
      headline: "Listening for more than loudness",
      takeaway: "Chirpet reads pitch, rhythm, beat drops and the mood of the music, not just volume, so the birds can tell talk from music.",
    },
    approach: "Birds, not bars",
    headlines: {
      "Day and night": "Two skies",
      "The flock": "Seven birds, cut to fly",
      Plumage: "Feathers that catch the light",
      "How it listens": "The room sets the flock",
      "On the Mac": "Behind your desktop",
    },
    takeaways: {
      "How it listens": "Every change in the room has its own answer in the sky.",
    },
    results: {
      headline: "A sky that hears the room",
      takeaway: "Chirpet runs live as this site's wallpaper, and on the Mac as a desktop background and screen saver.",
    },
    next: {
      headline: "Shared skies",
      takeaway: "Chirpet's code can already share one sky between visitors. Next I'd put that online, so friends in different places can fly in the same sky.",
    },
  },
  "cursor-pet": {
    cover: { src: "/images/projects/cursor-pet/both-cats-cloud.png", width: 1022, height: 606 },
    question: "What if waiting on an AI agent felt like keeping a pet company?",
    problem:
      "Coding agents work in the background, and it's easy to miss the moment one finishes or stops to ask for approval. A status line in an editor is easy to ignore, and it's gone once the editor closes.",
    howItWorks: ["An agent starts working, and she walks", "It needs you, and she flies up", "It finishes, and she celebrates"],
    outcome: "Two pets running as their own Mac apps",
    research: {
      headline: "Agent status, as a feeling",
      takeaway: "Cursor and Claude Code already report when an agent starts, needs you and finishes. Cursor Pet turns those hooks into something you notice without reading.",
    },
    approach: "A pet with a job",
    headlines: {
      "Two cats": "Two cats, one status",
      "The cloud": "A home to park on",
      "How she reacts": "Every event has a move",
      "Pixel sheets": "Frame by frame",
    },
    takeaways: {
      "How she reacts": "Each agent event maps to one move, so you can read her from across the screen.",
    },
    results: {
      headline: "A companion that stays on screen",
      takeaway: "She runs as her own Mac app, so she keeps you posted after Cursor closes, across several sessions at once.",
    },
    next: {
      headline: "More moves",
      takeaway: "Next I'd give the pets more reactions, and see which ones people actually notice while they work.",
    },
  },
  tabl: {
    question: "What if your creative work lived on a desk you could see, instead of in folders you forget?",
    problem:
      "Files and project tools hide work in lists and folders. Out of sight, half-finished pieces are easy to forget, and nothing feels like the desk you'd actually work at.",
    howItWorks: ["Drop papers, notes and sketchbooks on the table", "Arrange them like a real desk", "Tuck finished work into a folder"],
    outcome: "A working macOS app built with Electron and React",
    research: {
      headline: "Work you can see stays alive",
      takeaway: "A physical desk keeps work in view; folders put it away. tabl starts from the desk.",
      body: "I looked at how creative work actually sits while it's in progress: spread out, half-done, rearranged as ideas move. Project dashboards turn that into rows and statuses, which is the opposite of how it feels.",
    },
    approach: "Quiet and tactile by design",
    headlines: {
      "The table": "A desk, not a dashboard",
      "App icon": "An icon like a desk object",
      "Objects on the desk": "Things, not rows",
    },
    results: {
      headline: "A studio table on your Mac",
      takeaway: "tabl gives creative work a place to stay visible, with everything saved locally on your own machine.",
    },
    next: {
      headline: "Living on the table",
      takeaway: "Next I'd use tabl for a full project and see which objects the desk still needs, and whether a cluttered table stays useful.",
    },
  },
  imployed: {
    question: "How might students discover careers they didn't know existed?",
    problem:
      "Job boards assume you already know the title you're searching for. Students who only know a handful of careers never see the rest of the landscape.",
    howItWorks: ["Browse an industry", "Filter by salary and interests", "Read what the job is really like"],
    outcome: "Live at imployed.vercel.app",
    research: {
      headline: "You can't search for a job you've never heard of",
      takeaway: "The gap wasn't search; it was knowing what to search for.",
      body: "Career sites are built around keyword search and listings. For someone early on, the harder question comes first: what roles exist in this field, and which ones fit how I want to work?",
    },
    approach: "More magazine than job board",
    headlines: {
      Homepage: "A calm front door",
      "Explore careers": "Start with an industry",
      "Discover & personalize": "Ranked by fit",
      "Career detail": "The honest version of a job",
    },
    results: {
      headline: "1,700+ careers, browsable",
      takeaway: "Imployed turns a list of job titles into a place to explore, with every role explained in plain terms.",
    },
    next: {
      headline: "Testing curiosity",
      takeaway: "Next I'd watch students use Imployed to see whether they find roles they hadn't heard of, and which details make them want to learn more.",
    },
  },
  enro: {
    question: "What if your phone could tell you were going to be late before you did?",
    problem:
      "Most lateness isn't forgetting; it's losing track of time while getting ready. Calendar reminders fire at a fixed time and don't know whether you've actually started moving.",
    howItWorks: ["Read your calendar and email", "Watch your phone's sensors", "Call you when you're about to be late"],
    outcome: "A working hackathon prototype",
    research: {
      headline: "Reminders don't know where you are",
      takeaway: "A reminder at a fixed time can't tell whether you're already out the door, so Enro watches what you're doing instead.",
    },
    approach: "A nudge that comes early",
    headlines: {
      Demo: "A morning with Enro",
      "Logo sketches": "From clock face to radar",
    },
    results: {
      headline: "Built in a weekend",
      takeaway: "Enro went from idea to a working demo that reads a real schedule and calls when you're falling behind.",
    },
    next: {
      headline: "Getting the timing right",
      takeaway: "Next I'd test how early the call should come, and whether a call feels helpful or nagging after a week.",
    },
  },
  "portfolio-sketchbook": {
    question: "What if a portfolio felt like flipping through someone's sketchbook?",
    problem:
      "Portfolio templates split work into tidy grids and separate pages. My work spans projects, paintings and journalism, and a grid made it feel like three different people.",
    howItWorks: ["Open the sketchbook", "Browse every kind of work on one spread", "Find about and resume in the margins"],
    outcome: "An earlier homepage concept that shaped this site",
    research: {
      headline: "One person, many kinds of work",
      takeaway: "A sketchbook already holds everything side by side, so it became the frame.",
    },
    approach: "Informal on purpose",
    headlines: {
      "Sketchbook spread": "Everything on one spread",
    },
    results: {
      headline: "The idea behind this site",
      takeaway: "The sketchbook set the categories and the personal tone this portfolio still uses.",
    },
    next: {
      headline: "Where it went",
      takeaway: "The sketchbook evolved into the site you're on now; the notebook at the end of the homepage keeps its spirit.",
    },
  },
  "scot-scoop-news-logo": {
    question: "How do you make a student newspaper look like it should be taken seriously?",
    problem:
      "Scot Scoop's identity leaned on puns and light mascots. That suited the name, but not the serious student journalism the publication was doing.",
    howItWorks: ["Explore the existing identity", "Shift to an editorial direction", "Refine a hand-drawn monogram"],
    outcome: "A final mark used across the publication's site and social channels",
    research: {
      headline: "Starting from the old identity",
      takeaway: "Early directions played on the name; the work showed the publication needed something more credible.",
    },
    approach: "Credible and restrained",
    headlines: {
      "Final mark": "A double-S monogram",
      "Early explorations": "Playing on the scoop",
      "Editorial direction": "Built for the masthead",
    },
    takeaways: {
      "Final mark": "The final mark draws on the tradition of newspaper letterforms: hand-drawn first, then refined in Illustrator.",
      "Editorial direction": "A clean vector lockup carries the monogram across print and digital.",
    },
    results: {
      headline: "A mark for serious student journalism",
      takeaway: "Scot Scoop moved from a pun-driven identity to one that reads like a real masthead.",
    },
    next: {
      headline: "Extending the system",
      takeaway: "Next would be a small type and color system so the mark sits consistently across every story and post.",
    },
  },
  aeon: {
    question: "What if a wearable could give you more time instead of tracking how you spend it?",
    origin:
      "aeon came out of a 45-minute design sprint at Adobe Creative Café, then grew into a full product and campaign in Firefly Boards in under six hours.",
    problem:
      "For students and professionals alike, there never seems to be enough time. Productivity tools can organize a schedule, but they can't create more hours in the day.",
    howItWorks: ["Twist the inner band", "Choose how many hours to rewind", "Press to lock it in"],
    outcome: "A full product concept and campaign, from sprint to fake ad, in under six hours",
    research: {
      headline: "Jewelry first, technology second",
      takeaway: "The brief: a calm, premium object busy people would want to wear, inspired by Oura Ring and Apple Watch.",
    },
    process: "Every step, from concept to the fake ad, happened in one Firefly Boards session.",
    headlines: {
      "Problem & concept": "Turning back time",
      "Creative brief": "Editorial, premium, timeless",
      "Interaction design": "A twist, not a screen",
      Logo: "A lowercase serif in metal",
      "Marketing Strategy": "Selling a lifestyle, not sci-fi",
      "Campaign explorations": "Testing the world first",
      Billboards: "An object of desire",
      "Continuous billboards concept": "Missed it? aeon.",
      "Fake ad video": "Everything pauses",
      "bonus: my brainstorming": "Where it started",
    },
    takeaways: {
      "Problem & concept": "aeon is a bracelet that lets you rewind time by a few hours, so the day has room again.",
      "Creative brief": "The brief set the audience, the brand direction and five design principles before any visuals.",
      "Interaction design": "The interaction is a physical twist and press, with haptic feedback instead of a display.",
      "bonus: my brainstorming": "The first notes from the design sprint.",
    },
    results: {
      headline: "A product and campaign in one afternoon",
      takeaway: "In under six hours, aeon went from a sprint idea to a product, a logo, billboards and a fake ad.",
    },
    next: {
      headline: "From speculative to physical",
      takeaway: "Next I'd prototype the band's twist-and-lock interaction in hand, to test whether it feels as intentional as it looks.",
    },
  },
  "adobe-campus-case-study": {
    question: "What would a more creative UC San Diego look like?",
    origin:
      "UCSuperDesign is a field guide made as an Adobe campus case study, proposing ways UC San Diego could make more room for creative work.",
    problem:
      "UC San Diego is known for science and engineering. Its creative side exists, but it's spread out and easy to miss.",
    howItWorks: ["Look at campus as it is", "Propose a more creative version", "Publish it as a field guide"],
    outcome: "UCSuperDesign, a field guide proposing a more creative campus",
    research: {
      headline: "Seeing campus differently",
      takeaway: "The guide starts from the campus students already know and asks where creativity could show up.",
    },
    headlines: {
      "Field guide": "UCSuperDesign",
      Pages: "Inside the guide",
    },
    takeaways: {
      "Field guide": "A field guide format makes the proposal something you can carry around campus.",
      Pages: "Spreads from the guide.",
    },
    results: {
      headline: "A guide to a more creative campus",
      takeaway: "UCSuperDesign gives the idea of a more creative UC San Diego a concrete, shareable form.",
    },
    next: {
      headline: "Taking it off the page",
      takeaway: "Next would be testing one proposal from the guide on campus and seeing who shows up.",
    },
  },
  "brandy-x-yrb": {
    question: "How could Brandy Melville reach beyond its one-size, coastal image?",
    problem:
      "Brandy Melville faces backlash over exclusionary sizing, fast-fashion waste, a narrow audience and aesthetic fatigue.",
    howItWorks: ["Pair Brandy with Yellow Rat Bastard", "Release a 72-hour genderless capsule", "Shoot it raw on 35mm"],
    outcome: "A full campaign pitch: strategy, capsule and photography",
    research: {
      headline: "Naming the brand's problems",
      takeaway: "The pitch started by listing what was hurting the brand, then answering each one directly.",
    },
    approach: "Not made to fit in",
    headlines: {
      Campaign: "Downtown, on 35mm",
      Issues: "What the brand is up against",
      Proposal: "Four answers",
      Process: "How it came together",
    },
    takeaways: {
      Campaign: "Raw 35mm photography takes the brand from coastal preppy to downtown SoHo.",
      Process: "Sketches and work in progress behind the pitch.",
    },
    results: {
      headline: "A pitch with an answer for every problem",
      takeaway: "Each issue the brand faces is matched by one part of the capsule: sizing, materials, aesthetic and audience.",
    },
    next: {
      headline: "Testing the drop",
      takeaway: "Next would be testing whether a 72-hour window builds demand or just frustration.",
    },
  },
  ironmind: {
    question: "How do you explain an AI readiness platform in the time it takes to walk past a booth?",
    problem:
      "IronMind turns wearable and performance data into team decisions, which is a lot to explain. The print pieces had to land in seconds.",
    howItWorks: ["Open on the challenge", "Show how the data becomes decisions", "Sum it up in one line"],
    outcome: "A trifold brochure and a retractable banner",
    research: {
      headline: "Starting from the missed signal",
      takeaway: "The story begins where teams hurt most: valuable signals noticed too late.",
    },
    approach: "Data to decisions in 90 seconds",
    headlines: {
      "Trifold brochure": "A brochure that opens on the problem",
      "Retractable banner": "One line, read from across the room",
      Process: "How it came together",
    },
    takeaways: {
      "Trifold brochure": "Each fold moves from the challenge to the platform to what it decides.",
      "Retractable banner": "The banner carries one message: data to decisions in 90 seconds.",
      Process: "Drafts and work in progress behind the final pieces.",
    },
    results: {
      headline: "Two pieces, one message",
      takeaway: "The brochure and banner tell the same story at two distances: up close and across the room.",
    },
    next: {
      headline: "Beyond print",
      takeaway: "Next would be carrying the same story into a short deck or a one-page site.",
    },
  },
};
