import { type CaseStudy } from "@/types/caseStudy";

const IMG = "/images/projects/graduaid";

/**
 * Graduaid. The written copy is Shiyo's, moved over from the earlier Graduaid
 * page. Every todo(...) is something the template asks for that the old page
 * didn't have.
 */
export const GRADUAID_CASE_STUDY: CaseStudy = {
  slug: "graduaid",
  hero: {
    eyebrow: "Graduaid · Product design case study",
    question:
      "How might we help UCSD students plan a degree they can actually register for — without juggling PDFs, degree audits, and spreadsheets that never validate prerequisites in calendar order?",
    skills: ["Product design", "Interaction design", "Information architecture", "Front-end development"],
    cover: {
      src: "/videos/graduaid-walkthrough.mov",
      alt: "Graduaid product walkthrough",
      video: true,
      poster: `${IMG}/overview.png`,
    },
  },
  overview: {
    name: "Graduaid",
    definition:
      "A UCSD degree planner that validates every course placement against real prerequisites and quarter offerings — before registration.",
    origin:
      "Graduaid maps UCSD requirements onto a draggable four-year timeline — a planner I built after degree audits, PDF flowcharts, and the Schedule of Classes failed to answer one question: does this plan actually work?",
    problem:
      "Students must satisfy overlapping structures at once — major sequences, college GEs, prerequisite chains, and courses offered only in specific quarters. Spreadsheets and PDF flowcharts do not know any of this.",
    howItWorks: [
      "Pick your college, major and minor",
      "Drag courses onto a four-year timeline",
      "Every placement is checked in calendar order",
    ],
  },
  facts: {
    role: "Product design & development",
    timeline: "2025–2026",
    outcome: "A working planner that checks a full four-year plan against UCSD's real rules",
  },
  metrics: [],
  acts: [
    {
      title: "Discovery",
      chapters: [
        {
          label: "Challenge",
          headline: "Four years, five tools, no answer",
          takeaway: "Degree audits, PDF flowcharts and the Schedule of Classes each hold part of the rules, and none of them checks a plan in calendar order.",
          cards: [
            {
              label: "Wrong medium",
              text: "Degree audits, GE trackers, and the Schedule of Classes live in separate places — none talk when you're stress-testing a plan.",
            },
            {
              label: "Experimentation is punished",
              text: "Change your minor or move a course earlier? Most tools skip validation until registration or auto-schedule in ways students don't trust.",
            },
            {
              label: "Feedback is too late or too noisy",
              text: "Prereq violations are easy to miss — and alarming UI breaks focus instead of teaching the rules.",
            },
          ],
        },
        {
          label: "Research",
          headline: "Starting from my own plan",
          takeaway: "Planning my own UCSD degree showed that no tool could answer the one question that matters: does this plan actually work?",
          body: [
            "I went through the tools a student uses today — the degree audit, the department flowcharts and the Schedule of Classes — and wrote down where each one stopped helping. Every gap came back to order: knowing a course is required doesn't tell you when you can take it.",
          ],
        },
        {
          label: "Goals",
          headline: "One plan, checked as you build it",
          takeaway: "Graduaid had to put every requirement in one place and check each move the moment it's made.",
          points: [
            "One workspace — requirements pool, timeline, and metrics in a single view.",
            "Validate in calendar order — prereqs satisfied before the term, not just somewhere on the plan.",
            "Assist, don't override — valid-term hints, Fix actions, and undo; student stays in control.",
            "Calm over clever — course rows are the hero, not the chrome.",
            "Teach the rules — prereq trees and hover chains visible while you plan.",
          ],
        },
      ],
    },
    {
      title: "Design",
      chapters: [
        {
          label: "Process",
          headline: "Paper flows first",
          takeaway: "I designed the core flows first: choosing a program, bringing in credit, and placing courses across four years.",
          body: [
            "I mapped core flows on paper before high-fidelity UI: choose college, major, and minor; import transcript credit; visualize four years across quarters; drag courses into terms; flag prerequisite and availability conflicts.",
            "Graduaid splits the screen into three layers: a requirements sidebar, a four-year timeline, and a validation engine that powers drag highlights, locked rows, alerts, and Fix actions — so every surface agrees on what valid means.",
          ],
          points: [
            "Program setup: college, major, minor, Warren Programs of Concentration.",
            "Credit import: university transcript and AP/high school via OCR.",
            "Planning loop: drag from pool → valid-term highlights → sidebar mutes placed courses.",
            "Conflict states: prerequisite errors (hard lock) vs. quarter availability (warning).",
          ],
          columns: 3,
          media: [
            {
              src: "/images/notebook/degree-planner.webp",
              alt: "Notebook page: degree and class planner flowchart for UCSD",
              width: 799,
              height: 1400,
              caption: "From the notebook: the first flowchart",
            },
          ],
        },
        {
          label: "How validation works",
          headline: "Checked in calendar order",
          takeaway:
            "The differentiator is calendar-order simulation — not “do you have the prereq somewhere on the plan?” but “do you have it before this term?” That matches how registration actually works.",
          cards: [
            {
              label: "Simulate prerequisites in order",
              text: "Each course stores grouped prereqs. The engine walks years and quarters chronologically, building a satisfied set from transcript credit plus scheduled courses before evaluating each placement.",
            },
            {
              label: "Highlight valid quarters while dragging",
              text: "While dragging, valid terms highlight in neutral gray. The same simulation powers drop targets — if a quarter glows, prerequisites pass and the course is historically offered there.",
            },
            {
              label: "Alerts & recovery",
              text: "Alerts include Move to earliest valid term — scan forward from Frosh year to the first slot where rules pass.",
            },
          ],
          media: [
            {
              src: `${IMG}/feature-validation.png`,
              alt: "Validation alerts with Fix action",
              width: 1821,
              height: 825,
              caption: "COGS 100 before COGS 1 surfaces in the metrics panel with a one-click Fix to the earliest valid term.",
            },
            {
              src: `${IMG}/feature-locked-row.png`,
              alt: "Locked course row on timeline",
              width: 1029,
              height: 222,
              caption: "Locked rows show the same message as the alert panel — students see the problem on the row itself, not only in a dropdown.",
            },
          ],
        },
        {
          label: "Features",
          headline: "One timeline for the whole degree",
          takeaway: "A student can see every requirement, place courses into quarters and catch problems in one view.",
          media: [
            {
              src: `${IMG}/feature-drag.png`,
              alt: "Timeline with valid quarter highlights during drag",
              width: 3297,
              height: 2109,
              caption: "Drag & drop timeline: drag courses onto quarters; valid terms highlight in gray while dragging and the sidebar mutes placed courses.",
            },
            {
              src: `${IMG}/feature-course-detail.png`,
              alt: "Course detail card",
              width: 1491,
              height: 1983,
              caption: "Course detail: anchored detail card with prerequisite tree, quarters offered, unlock paths, and requirement mapping.",
            },
            {
              src: `${IMG}/feature-sidebar.png`,
              alt: "Requirements sidebar with grouped requirements and progress",
              width: 514,
              height: 644,
              caption: "Requirements pool: all graduation requirements in one sidebar — major sequences, one-of groups, college GEs, and university requirements.",
            },
            {
              src: `${IMG}/feature-program.png`,
              alt: "Program setup panel",
              width: 4134,
              height: 372,
              caption: "Program setup: select college, major, and minor, then Run to rebuild the sidebar from the UCSD catalog.",
            },
            {
              src: `${IMG}/feature-tabs.png`,
              alt: "Schedule tabs",
              width: 4134,
              height: 126,
              caption: "Multiple schedules: tabbed what-if plans — duplicate, rename, delete, with silent auto-save and undo.",
            },
          ],
        },
        {
          label: "Interaction design",
          headline: "A planner that teaches as you go",
          takeaway: "Course rows are the hero — shared between sidebar and timeline. The UI teaches catalog rules while you plan.",
          points: [
            "2px category stripe on rows — expands/highlights on hover.",
            "Neutral drag ghost and full-height gray drop zones.",
            "Silent auto-save with ⌘Z undo.",
            "Day and night themes via CSS tokens.",
          ],
          media: [
            {
              src: "/videos/graduaid-night-mode.mov",
              alt: "Graduaid timeline in night mode",
              video: true,
              poster: `${IMG}/feature-night-timeline.png`,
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
          headline: "A plan that holds up at registration",
          takeaway: "Graduaid turns a four-year plan into something a student can check before registration, not discover is broken during it.",
          body: [
            "Every placement is checked against prerequisites and the quarters a course is actually offered, so mistakes show up while planning instead of at the enrollment deadline.",
          ],
        },
        {
          label: "Next steps",
          headline: "Getting it into students' hands",
          takeaway: "Next I'd put Graduaid in front of students during planning season and see where their plans and the checks disagree.",
          body: ["The rules are only as good as the catalog data behind them. Next I'd test it across more majors and colleges, and find where real student plans break it."],
        },
      ],
    },
  ],
  links: [{ label: "Try Graduaid", href: "https://graduaid.vercel.app/", note: "The live planner." }],
};
