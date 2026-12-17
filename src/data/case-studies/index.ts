import { caseStudyFromWork } from "@/lib/caseStudyFromWork";
import type { CaseStudy } from "@/types/caseStudy";
import type { PortfolioWork } from "@/types/portfolio";

import { BRISBANE_CASE_STUDY } from "./brisbane";
import { DESKKEEPER_CASE_STUDY } from "./deskkeeper";
import { GRADUAID_CASE_STUDY } from "./graduaid";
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
  secretaryat: SECRETARYAT_CASE_STUDY,
  deskkeeper: DESKKEEPER_CASE_STUDY,
  "triton-trading-group": TRITON_CASE_STUDY,
  "brisbane-2032": BRISBANE_CASE_STUDY,
};

/**
 * Every project page is a case study (question, summary, Discovery, Design,
 * Impact). Ones not written out by hand are laid out from their existing page.
 */
export function getCaseStudy(work: PortfolioWork): CaseStudy {
  return CASE_STUDIES[work.slug] ?? caseStudyFromWork(work, WORK_COPY[work.slug]);
}
