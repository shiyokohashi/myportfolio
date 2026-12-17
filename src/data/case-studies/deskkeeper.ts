import { type CaseStudy } from "@/types/caseStudy";

/**
 * Deskkeeper. The written copy is Shiyo's, moved over from the earlier
 * Deskkeeper page. Every todo(...) is something the template asks for that the
 * old page didn't have.
 */
export const DESKKEEPER_CASE_STUDY: CaseStudy = {
  slug: "deskkeeper",
  hero: {
    eyebrow: "Deskkeeper · Desktop app",
    question: "What if clearing a messy desktop took seconds per file instead of an afternoon in Finder?",
    skills: ["Product design", "Interaction design", "Information architecture", "Desktop development"],
    cover: {
      src: "/images/home-selected/deskkeeper.webp",
      alt: "Deskkeeper: a large file preview with Skip, Trash and Review buttons above a row of folders",
    },
  },
  overview: {
    name: "Deskkeeper",
    definition: "Desktop file review app for sorting downloads, screenshots, and loose files.",
    origin: "My own desktop kept filling with screenshots, downloads and files I meant to sort later. Cleaning it in Finder meant opening every file, so it never happened.",
    problem: "Loose files pile up because sorting them takes too many steps. Finder shows a list of names, so you open each file to remember what it is, then dig for the right folder.",
    howItWorks: ["See one file at a time, large", "Skip, trash, or mark it for review", "Drop it into a folder and move on"],
  },
  facts: {
    role: "Design & development",
    timeline: "2026",
    outcome: "A working macOS app — you can open it from the dock on this site",
  },
  metrics: [],
  acts: [
    {
      title: "Discovery",
      chapters: [
        {
          label: "Research",
          headline: "Why desktops get messy",
          takeaway: "The pile isn't the problem; deciding is. Every file needs a quick look and one decision, and Finder makes both slow.",
          body: [
            "I looked at what actually lands on a desktop — mostly screenshots and downloads — and at the steps it takes to clear one in Finder. Most files only need one look and one choice, so the app is built around making that one choice fast.",
          ],
        },
      ],
    },
    {
      title: "Design",
      chapters: [
        {
          label: "Review, don't dig",
          headline: "One file at a time",
          takeaway:
            "Deskkeeper is a macOS-style utility for clearing a messy desktop — preview a file, decide in seconds, and move on without opening Finder or digging through folders.",
          body: [
            "Files, folders, and a review queue each get their own tab. The main view shows a large preview with metadata, plus quick actions to skip, trash, or mark for review.",
            "A folder carousel at the bottom keeps context visible — recent collections, labeled stacks, and blank slots for things you'll sort later.",
          ],
        },
        {
          label: "Product demo",
          headline: "Sorting at the speed of a glance",
          takeaway: "Preview files, sort into folders, and clear a messy desktop without leaving the app.",
          media: [
            {
              src: "/videos/deskkeeper.mov",
              alt: "Product demo: previewing files and sorting them into folders",
              video: true,
              poster: "/images/home-selected/deskkeeper.webp",
            },
          ],
        },
        {
          label: "App icon",
          headline: "A folder that sweeps itself",
          takeaway: "The icon is a broom over a frosted folder: the app's whole job in one picture.",
          media: [{ src: "/images/projects/deskkeeper/icon.png", alt: "The Deskkeeper app icon", width: 280, height: 280 }],
        },
      ],
    },
    {
      title: "Impact",
      chapters: [
        {
          label: "Results",
          headline: "A desktop you can clear in one sitting",
          takeaway: "Deskkeeper turns sorting into a run of quick decisions: look, choose, next.",
          body: [
            "It's a working app with a review queue, folder carousel, and skip, trash and review actions, so clearing a desktop happens in one place.",
          ],
        },
        {
          label: "Next steps",
          headline: "Testing it on real desktops",
          takeaway: "Next I'd hand it to people with the messiest desktops and time how long a full clear-out takes.",
          body: ["The open question is whether people come back to it after the first big clean-up. I'd test a weekly nudge to see if it keeps the desktop clear for good."],
        },
      ],
    },
  ],
  links: [],
};
