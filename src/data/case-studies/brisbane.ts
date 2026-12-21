import { type CaseStudy, type CaseStudyMedia } from "@/types/caseStudy";

const IMG = "/images/projects/brisbane-2032";
const page = (file: string, alt: string, caption?: string): CaseStudyMedia => ({
  src: `${IMG}/${file}`,
  alt,
  caption,
  width: 3600,
  height: 2026,
});

/**
 * Brisbane 2032. The written copy is Shiyo's, moved over from the earlier
 * Brisbane case study page. Every todo(...) is something the template asks for
 * that the old page didn't have.
 */
export const BRISBANE_CASE_STUDY: CaseStudy = {
  slug: "brisbane-2032",
  hero: {
    eyebrow: "Brisbane 2032 · Brand identity, 2026",
    question: "What could a Brisbane Summer Olympics look and feel like?",
    skills: ["Brand identity", "Logo design", "Campaign design", "Research"],
    cover: page("billboard.png", "Bound for Gold Brisbane 2032 billboard showing kangaroo to athlete motion"),
  },
  overview: {
    name: "Brisbane 2032",
    definition:
      "A production case study for UCSD Adwave — a full branding system for the Brisbane 2032 Summer Olympic Games, from identity research through out-of-home and ticket applications.",
    origin:
      "This project explores what a Brisbane Summer Olympics could look and feel like — set against the alpine, editorial tone of French Alps 2030. The direction needed to feel natural, dynamic, and atmospheric: rooted in the Brisbane River, community rhythm, and the kinetic energy of track and aquatics.",
    problem: "The brief was a full identity for an Olympics that hasn't happened yet. It had to feel specific to Brisbane, not just generically Australian, and hold together from a logo to a billboard to a ticket.",
    howItWorks: ["Research Brisbane and past Games", "A kangaroo-to-athlete mark", "Billboard and event tickets"],
  },
  facts: {
    role: "Brand & campaign design",
    timeline: "2026",
    outcome: "Logo, billboard, tickets",
  },
  metrics: [],
  acts: [
    {
      title: "Discovery",
      chapters: [
        {
          label: "Discovery & planning",
          headline: "Starting from the river",
          takeaway:
            "Early planning mapped research areas, thematic keywords, and deliverables: logo, merchandise, ticket stub, billboards, and transit/social applications. Two concept threads anchored the work — sports motion and river systems — with track & field and aquatics as primary sport references.",
          points: [
            "Keywords: natural, dynamic, atmospheric, connection, ripple, glow, rhythm.",
            "Motifs: Brisbane River, kangaroo silhouette, boomerang ring patterns.",
            "Research: Brisbane climate, Indigenous history, urban infrastructure, and Olympic precedent.",
          ],
          media: [
            page(
              "page-01.png",
              "Handwritten planning notes and early logo sketches",
              "Initial planning notes — keywords, deliverables, and early kangaroo–river explorations.",
            ),
          ],
        },
        {
          label: "Logo research",
          headline: "Looking for one continuous line",
          takeaway:
            "Logo research pulled from Olympic history, Brisbane geography, and Australian symbolism — looking for a mark that could stand alone while feeling fluid and place-specific.",
          points: [
            "Center the Brisbane River — a defining feature of the city and a focus of pre-Games ecological investment in Southeast Queensland.",
            "Study past Games marks for simplicity and standalone clarity; Sydney 2000 informed palette and ring treatment.",
            "Combine kangaroo form with river curvature in a single continuous line.",
          ],
          media: [page("logo-research.png", "Logo research mood board and finished kangaroo river mark")],
        },
        {
          label: "Ticket research",
          headline: "A city of many cultures",
          takeaway:
            "Ticket concepts drew from vintage sport graphics, surf culture, and Brisbane's demographic character — one of Australia's most multicultural cities, shaped by migration from Asia, the Middle East, Africa, and the Pacific Islands.",
          media: [page("ticket-inspo.png", "Ticket design inspiration including sport graphics and surf photography")],
        },
      ],
    },
    {
      title: "Design",
      chapters: [
        {
          label: "The idea",
          headline: "From kangaroo to athlete",
          takeaway:
            "The system centers on a kangaroo-to-athlete motion narrative — Australia's native symbol transforming into human performance — carried through logo lockups, a “Bound for Gold” out-of-home campaign, and event tickets designed for a multicultural, community-forward host city.",
        },
        {
          label: "Logo system",
          headline: "Ten ways to frame one mark",
          takeaway:
            "Ten lockup directions tested framing devices, colorways, and typographic arrangements — from arch and stadium silhouettes to circular badges and stacked wordmarks.",
          media: [page("logo-explorations.png", "Grid of ten Brisbane 2032 logo variations")],
        },
        {
          label: "Out-of-home campaign",
          headline: "Bound for Gold",
          takeaway:
            "The “Bound for Gold” billboard extends the identity into campaign space — gold field, subtle track texture, and a sequential transition from kangaroo to sprinter built from the logo's motion logic.",
          points: [
            "Headline ties directly to the kangaroo theme and medal ambition.",
            "Logo mark opens the sequence; athletes resolve into full stride at the right edge.",
            "Warm gold palette codes the work as unmistakably Australian summer.",
          ],
        },
        {
          label: "Event tickets",
          headline: "Tickets that run with the athletes",
          takeaway:
            "Finished stubs apply the rising “up” motif from the track campaign — community members and first responders run alongside athletes. Track & field uses outback rock texture; aquatics uses lane geometry from above.",
          points: [
            "Shared header: Brisbane 2032 wordmark, date, and barcode.",
            "Track ticket: textured red-earth field with lane numbers and gate info.",
            "Aquatics ticket: overhead pool lanes with stadium seating at the base.",
            "System designed to extend across additional sports.",
          ],
          media: [page("tickets.webp", "Finished Brisbane 2032 track and field and swimming event tickets")],
        },
      ],
    },
    {
      title: "Impact",
      chapters: [
        {
          label: "Results",
          headline: "One system, three applications",
          takeaway: "A logo, a billboard and event tickets that read as one Brisbane 2032 identity.",
        },
        {
          label: "Next steps",
          headline: "Taking it further",
          takeaway: "Next I'd extend the ticket system to more sports and bring the mark to merchandise and transit.",
        },
      ],
    },
  ],
  links: [],
};
