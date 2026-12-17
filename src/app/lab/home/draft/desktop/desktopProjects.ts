import { findWork } from "@/data/works";
import { getCarouselDisplaySrc, getVideoPoster, isVideoSrc } from "@/lib/media";

export type DesktopProjectId =
  | "aeon"
  | "triton-finance-group"
  | "brisbane-2032"
  | "plore";

export type DesktopProjectConfig = {
  id: DesktopProjectId;
  label: string;
  slug: string;
  thumb: string;
  thumbVideo?: string;
  hint: string;
  /** Opens this address instead of a page on this site. */
  href?: string;
  iconX: number;
  iconY: number;
  windowX: number;
  windowY: number;
  width: number;
  height: number;
  minWidth: number;
  minHeight: number;
};

function projectThumb(slug: string): string {
  const project = findWork(slug);
  if (!project?.thumbnail) return "";
  return getCarouselDisplaySrc(project.thumbnail, slug) ?? getVideoPoster(slug) ?? project.thumbnail;
}

function projectVideoThumb(slug: string): string | undefined {
  const project = findWork(slug);
  if (!project?.thumbnail || !isVideoSrc(project.thumbnail)) return undefined;
  // The first seconds at icon size: the full videos run to 42 MB.
  return project.thumbnail.replace("/videos/", "/videos/icons/");
}

function projectHint(slug: string): string {
  return findWork(slug)?.summary ?? "";
}

export const DESKTOP_PROJECTS: Record<DesktopProjectId, DesktopProjectConfig> = {
  aeon: {
    id: "aeon",
    label: "aeon",
    slug: "aeon",
    thumb: projectThumb("aeon"),
    thumbVideo: projectVideoThumb("aeon"),
    hint: projectHint("aeon"),
    iconX: 64,
    iconY: 116,
    windowX: 88,
    windowY: 72,
    width: 760,
    height: 540,
    minWidth: 420,
    minHeight: 320,
  },
  "triton-finance-group": {
    id: "triton-finance-group",
    label: "Triton Finance",
    slug: "triton-finance-group",
    thumb: projectThumb("triton-finance-group"),
    hint: projectHint("triton-finance-group"),
    iconX: 228,
    iconY: 196,
    windowX: 200,
    windowY: 64,
    width: 740,
    height: 520,
    minWidth: 400,
    minHeight: 300,
  },
  "brisbane-2032": {
    id: "brisbane-2032",
    label: "Brisbane 2032",
    slug: "brisbane-2032",
    thumb: projectThumb("brisbane-2032"),
    hint: projectHint("brisbane-2032"),
    iconX: 236,
    iconY: 262,
    windowX: 140,
    windowY: 120,
    width: 760,
    height: 540,
    minWidth: 420,
    minHeight: 320,
  },
  plore: {
    id: "plore",
    label: "plore",
    slug: "plore",
    thumb: "/images/projects/plore/thumb.png",
    hint: "A weekly bucket list of real-world challenges for your friend group.",
    href: "https://plore-ivory.vercel.app/",
    iconX: 74,
    iconY: 562,
    windowX: 180,
    windowY: 90,
    width: 760,
    height: 540,
    minWidth: 420,
    minHeight: 320,
  },
};

/** plore and Triton sit in Selected projects under the desktop, so not on it as well. */
const OFF_DESKTOP: DesktopProjectId[] = ["plore", "triton-finance-group"];

export const DESKTOP_PROJECT_IDS = (Object.keys(DESKTOP_PROJECTS) as DesktopProjectId[]).filter(
  (id) => !OFF_DESKTOP.includes(id),
);
