import { caseStudyFromWork } from "@/lib/caseStudyFromWork";
import type { CaseStudy, CaseStudyChapter } from "@/types/caseStudy";
import type { PortfolioWork } from "@/types/portfolio";

import { BRISBANE_CASE_STUDY } from "./brisbane";
import { BUILD_CHAPTERS } from "./build";
import { DESKKEEPER_CASE_STUDY } from "./deskkeeper";
import { GRADUAID_CASE_STUDY } from "./graduaid";
import { METHIS_CASE_STUDY } from "./methis";
import { PLORE_CASE_STUDY } from "./plore";
import { SCRAL_CASE_STUDY } from "./scral";
import { SECRETARYAT_CASE_STUDY } from "./secretaryat";
import { TRITON_CASE_STUDY } from "./triton";
import { WORK_COPY } from "./work-copy";

/** Case studies written out by hand, by slug. */
const CASE_STUDIES: Record<string, CaseStudy> = {
  plore: PLORE_CASE_STUDY,
  graduaid: GRADUAID_CASE_STUDY,
  scral: SCRAL_CASE_STUDY,
  methis: METHIS_CASE_STUDY,
  secretaryat: SECRETARYAT_CASE_STUDY,
  deskkeeper: DESKKEEPER_CASE_STUDY,
  "triton-finance-group": TRITON_CASE_STUDY,
  "brisbane-2032": BRISBANE_CASE_STUDY,
};

/** Only these have real results to show (playtests, numbers); the rest end at Design. */
const WITH_IMPACT = new Set(["plore", "triton-finance-group"]);

/**
 * Every project page is a case study (question, summary, Discovery, Design,
 * and Impact where there are results). Ones not written out by hand are laid
 * out from their existing page.
 */
export function getCaseStudy(work: PortfolioWork): CaseStudy {
  const written = CASE_STUDIES[work.slug] ?? caseStudyFromWork(work, WORK_COPY[work.slug]);
  const study = withBuild(written, BUILD_CHAPTERS[work.slug]);
  if (WITH_IMPACT.has(work.slug)) return study;
  return { ...study, acts: study.acts.filter((act) => act.title !== "Impact") };
}

/** How it's built, its design decisions and its notebook page, right after Design. */
function withBuild(study: CaseStudy, chapters?: CaseStudyChapter[]): CaseStudy {
  if (!chapters?.length) return study;
  const at = study.acts.findIndex((act) => act.title === "Design") + 1;
  const acts = [...study.acts];
  acts.splice(at > 0 ? at : acts.length, 0, { title: "Build", chapters });
  return { ...study, acts };
}
