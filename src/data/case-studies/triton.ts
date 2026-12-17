import { type CaseStudy, type CaseStudyMedia } from "@/types/caseStudy";

const IMG = "/images/projects/triton-trading";

/** A tall poster, shown whole. */
const poster = (path: string, alt: string, caption?: string, width = 819, height = 1024): CaseStudyMedia => ({
  src: `${IMG}/${path}`,
  alt,
  caption,
  width,
  height,
});

/**
 * Triton. The written copy, numbers and captions are Shiyo's, moved over from
 * the earlier Triton Finance Group page. Every todo(...) is something the
 * template asks for that the old page didn't have.
 */
export const TRITON_CASE_STUDY: CaseStudy = {
  slug: "triton-trading-group",
  hero: {
    eyebrow: "Triton Finance Group · Brand & marketing, 2025–26",
    question: "How do you make a student finance club the one everyone wants to apply to?",
    skills: ["Brand identity", "Marketing strategy", "Recruitment campaigns", "Social media design", "Team leadership"],
    cover: {
      src: "/images/home-selected/triton.webp",
      alt: "Triton recruitment posters: Drive Your Future, Rush Triton Trading, and Coming soon",
    },
  },
  overview: {
    name: "Triton Finance Group",
    definition: "UCSD's premier pre-professional finance organization.",
    origin:
      "As Chief Marketing Officer and Head of Graphic Design at Triton Finance Group, UCSD's premier pre-professional finance organization, I lead branding, social, and recruitment campaigns across campus and digital channels.",
    problem: "Students choose clubs from what they see online and on Library Walk. To stand out, the club needed to look and sound like one organization everywhere it showed up.",
    howItWorks: [
      "One identity across every channel",
      "Recruitment campaigns on Instagram, LinkedIn and campus",
      "Regular recaps keep followers coming back",
    ],
  },
  facts: {
    role: "Chief Marketing Officer · Head of Graphic Design",
    team: [{ name: "20-person team", role: "Marketing, design & operations" }],
    timeline: "2025–26",
    outcome: "Social reach up 3,400% to 250K monthly views",
  },
  metrics: [
    { value: "1,600+", label: "Followers" },
    { value: "200+", label: "Applications" },
    { value: "250K", label: "Monthly views", note: "A 3,400% lift in social reach." },
  ],
  acts: [
    {
      title: "Discovery",
      chapters: [
        {
          label: "Audience",
          headline: "Recruiting students who scroll first",
          takeaway: "Students needed to see what the club does and who's in it before they'd show up to an info night.",
          body: [
            "Most students first meet a club on Instagram or LinkedIn, then decide whether to stop at its table. So every channel had to answer the same questions quickly: what the club does, which division fits, and when to show up.",
          ],
        },
      ],
    },
    {
      title: "Design",
      chapters: [
        {
          label: "One system",
          headline: "One look, every channel",
          takeaway:
            "Work spans the rebrand to TFG, social recaps, portfolio headers, Winter 2027, Fall 2026 and Spring 2026 recruitment, and a tabling banner — designed to stay cohesive from Instagram to LinkedIn to in-person outreach.",
        },
        {
          label: "Sketches",
          headline: "Lettered by hand first",
          takeaway:
            "The monogram started as a notebook page of T, F and G lettering: some built around a trident, most working out how the three letters could share one stem.",
          media: [
            { src: `${IMG}/rebrand/sketches.webp`, alt: "Notebook page of hand-drawn TFG monogram explorations", caption: "Early monogram sketches, from my notebook.", width: 1224, height: 1560 },
          ],
        },
        {
          label: "Rebrand",
          headline: "From a seal to a monogram",
          takeaway: "When Triton Trading Group became Triton Finance Group, the busy seal gave way to a TFG monogram that holds up small, in one colour, on any background.",
          columns: 3,
          media: [
            { src: `${IMG}/rebrand/before-seal.webp`, alt: "The old Triton Trading Group seal", caption: "Before: the Triton Trading Group seal.", width: 1200, height: 1200 },
            { src: `${IMG}/rebrand/monogram-navy.webp`, alt: "The TFG monogram in navy", caption: "After: the TFG monogram.", width: 1200, height: 1200 },
            { src: `${IMG}/rebrand/monogram-reversed.webp`, alt: "The TFG monogram reversed out of navy", caption: "Reversed, for dark grounds.", width: 1200, height: 1200 },
          ],
        },
        {
          label: "Winter Recruitment 2027 (preliminary)",
          headline: "Bullish on this quarter",
          takeaway: "Early drafts for winter recruitment: a teaser, the info night, and the schedule.",
          columns: 4,
          media: [
            poster("recruitment-winter-2027/bullish.webp", "Bullish on this quarter teaser", "Bullish on this quarter: the teaser, announcing that recruitment is coming soon.", 1080, 1350),
            poster("recruitment-winter-2027/info-night.webp", "Info Night poster", "Info Night: business casual, with location and time to come.", 1080, 1350),
            poster("recruitment-winter-2027/schedule-newspaper.webp", "Recruitment schedule newspaper poster", "Recruitment schedule: the announcement, as a newspaper headline.", 1080, 1350),
            poster("recruitment-winter-2027/schedule.webp", "Winter Recruitment 27 schedule", "The schedule: tabling, socials, the info night, and invite-only stock pitch night and interviews.", 1080, 1350),
          ],
        },
        {
          label: "Fall Recruitment 2026",
          headline: "Drive Your Future",
          takeaway: "The fall campaign builds anticipation before rush, from Coming soon teasers to the schedule and divisions.",
          columns: 4,
          media: [
            poster("recruitment-fall-2026/drive-your-future.jpg", "Drive Your Future poster"),
            poster("recruitment-fall-2026/rush-money.jpg", "Rush Triton Trading poster"),
            poster("recruitment-fall-2026/coming-soon.jpg", "Coming soon poster"),
            poster("recruitment-fall-2026/recruitment-teaser.jpg", "Recruitment teaser"),
            poster("recruitment-fall-2026/schedule.jpg", "Fall recruitment schedule"),
            poster("recruitment-fall-2026/about.jpg", "About Triton"),
            poster("recruitment-fall-2026/our-divisions.jpg", "Our divisions"),
            poster("recruitment-fall-2026/what-is-ttg.jpg", "What is TTG"),
            poster("recruitment-fall-2026/gbm-1.jpg", "First general body meeting"),
            poster("recruitment-fall-2026/our-community.jpg", "Our community"),
          ],
        },
        {
          label: "Spring Recruitment 2026",
          headline: "WE WANT YOU",
          takeaway: "Spring 2026 recruitment collateral for info sessions, social, and on-campus outreach.",
          columns: 3,
          media: [
            poster("recruitment/asset-02.png", "WE WANT YOU poster", "WE WANT YOU: hero graphic for the FP&A track, built around a bold call-to-action.", 1080, 1350),
            poster("recruitment/asset-03.png", "What we're looking for poster", "What we're looking for: qualifications and expectations for Financial Planning & Analysis applicants.", 1080, 1350),
            poster("recruitment/asset-05.png", "The cards poster", "The cards: TFG's playing-card motif with market chart imagery.", 1080, 1350),
            poster("recruitment/asset-01.png", "Recruitment schedule", "Recruitment schedule: tabling, info nights, and invite-only events.", 1275, 1650),
            poster("recruitment/asset-04.png", "Schedule cards", "Schedule cards: a two-week calendar with QR codes for applications, the website, and Instagram.", 1275, 1650),
          ],
        },
        {
          label: "Bimonthly quant recap",
          headline: "Showing the work, every two weeks",
          takeaway:
            "Recap graphics for LinkedIn and Instagram, giving followers a snapshot of what TFG's quant team has been working on.",
          columns: 3,
          media: [
            { src: `${IMG}/bimonthly-quant/may-13.png`, alt: "May 13 quant recap", width: 1200, height: 628, caption: "May 13: recent quant team activity and session takeaways." },
            { src: `${IMG}/bimonthly-quant/may-20.png`, alt: "May 20 quant recap", width: 1200, height: 628, caption: "May 20: new analysis, tools, and team updates." },
            { src: `${IMG}/bimonthly-quant/may-29.png`, alt: "May 29 quant recap", width: 1200, height: 628, caption: "May 29: closing out the current quant cycle." },
          ],
        },
        {
          label: "Monthly portfolio",
          headline: "A cover for every month",
          takeaway: "Header illustrations for TFG's monthly portfolio recap posts on the organization blog.",
          columns: 3,
          media: [
            poster("monthly-portfolio/november-2026.png", "November 2026 portfolio header", "November 2026: spotlight grid and holdings."),
            poster("monthly-portfolio/october-2026.png", "October 2026 portfolio header", "October 2026: wireframe mesh and spheres."),
            poster("monthly-portfolio/september-2026.png", "September 2026 portfolio header", "September 2026: discs and gold sphere."),
            poster("monthly-portfolio/march.png", "March portfolio header", "March portfolio roundup.", 1080, 1350),
            poster("monthly-portfolio/april.png", "April portfolio header", "April portfolio roundup.", 1080, 1350),
            poster("monthly-portfolio/may.png", "May portfolio header", "May portfolio roundup.", 1080, 1350),
          ],
        },
        {
          label: "Tabling banner",
          headline: "The table people stop at",
          takeaway:
            "The vertical banner for recruitment tabling: mission, divisions, backers and where we're at, redrawn with each campaign.",
          columns: 3,
          media: [
            poster("banner.png", "The Triton Trading Group tabling banner", "Before the rebrand: Triton Trading Group.", 480, 1152),
            poster("recruitment-fall-2026/one-pager.webp", "Fall 2026 tabling banner", "Fall 2026: Geisel Library on a dark page.", 833, 2000),
            poster("recruitment-winter-2027/one-pager.webp", "Winter 2027 tabling banner concept", "Winter 2027 concept: members on Wall Street, framed by the TFG monogram.", 833, 2000),
          ],
        },
      ],
    },
    {
      title: "Impact",
      chapters: [
        {
          label: "Results",
          headline: "1,600+ followers, 250K views a month",
          takeaway:
            "The system grew the org to 1,600+ followers and generated 200+ applications, while increasing social reach by 3,400% to 250K monthly views — built with a 20-person cross-functional team across marketing, design, and operations.",
          stats: [
            { value: "1,600+", label: "Followers" },
            { value: "200+", label: "Applications" },
            { value: "3,400%", label: "Lift in social reach" },
          ],
        },
        {
          label: "Next steps",
          headline: "Handing the system on",
          takeaway: "Next is a written brand guide so the next team can keep the system consistent without me.",
          body: ["I'd measure which posts actually turn into applications, so the next campaigns spend effort where it converts."],
        },
      ],
    },
  ],
  links: [],
};
