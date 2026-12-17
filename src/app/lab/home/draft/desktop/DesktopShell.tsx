"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import { ABOUT } from "@/data/about";
import { HOME_INTRO } from "@/data/home";
import { ChirpetWallpaper, type ChirpetHandle } from "@/components/ChirpetWallpaper";
import { PROJECTS } from "@/data/projects";
import { workHref } from "@/data/works";
import { renderedScale } from "@/lib/renderedScale";
import { AboutWindowContents } from "./AboutWindowContents";
import { DeskkeeperApp } from "../deskkeeper/DeskkeeperApp";
import { DesktopDock, type DockApp, type DockLink } from "./DesktopDock";
import { DesktopFileIcon } from "./DesktopFileIcon";
import { DesktopFolderIcon } from "./DesktopFolderIcon";
import { DESKTOP_FOLDERS, FOLDER_IDS, type FolderId } from "./desktopFolders";
import { DESKTOP_PROJECTS, DESKTOP_PROJECT_IDS, type DesktopProjectId } from "./desktopProjects";
import { DesktopWindow } from "./DesktopWindow";
import { FolderWindowContents } from "./FolderWindowContents";
import { HorseEscapeOverlay, type HorseEscapePayload } from "./HorseEscapeOverlay";
import { DesktopMenuBar } from "./DesktopMenuBar";
import { ResumeWindowContents } from "./ResumeWindowContents";
import { RecdWindowContents } from "./RecdWindowContents";
import { ScralWindowContents } from "./ScralWindowContents";

import { DesktopBottomChrome } from "./DesktopBottomChrome";
import { DesktopHoverTipProvider } from "./DesktopHoverTip";

import "./desktop.css";

type AppId = "secretaryat" | "deskkeeper" | "tabl" | "scral" | "recd";

type WindowState = {
  open: boolean;
  minimized: boolean;
  zIndex: number;
};

const APP_CONFIG: Record<
  AppId,
  {
    label: string;
    icon: string;
    title: string;
    hint: string;
    width: number;
    height: number;
    minWidth: number;
    minHeight: number;
    x: number;
    y: number;
  }
> = {
  secretaryat: {
    label: "Secretaryat",
    icon: "/images/projects/secretaryat/icon.png",
    title: "Secretaryat",
    hint: PROJECTS.find((project) => project.slug === "secretaryat")?.summary ?? "",
    width: 880,
    height: 648,
    minWidth: 600,
    minHeight: 440,
    x: 48,
    y: 20,
  },
  deskkeeper: {
    label: "Deskkeeper",
    icon: "/images/projects/deskkeeper/icon.png",
    title: "Deskkeeper",
    hint: PROJECTS.find((project) => project.slug === "deskkeeper")?.summary ?? "",
    width: 720,
    height: 560,
    minWidth: 480,
    minHeight: 400,
    x: 420,
    y: 48,
  },
  tabl: {
    label: "tabl",
    icon: "/images/projects/tabl/icon.png",
    title: "tabl",
    hint: PROJECTS.find((project) => project.slug === "tabl")?.summary ?? "",
    width: 960,
    height: 640,
    minWidth: 640,
    minHeight: 440,
    x: 120,
    y: 56,
  },
  scral: {
    label: "scral",
    icon: "/images/projects/scral/icon.png",
    title: "scral",
    hint: PROJECTS.find((project) => project.slug === "scral")?.summary ?? "",
    width: 1000,
    height: 660,
    minWidth: 420,
    minHeight: 440,
    x: 160,
    y: 36,
  },
  recd: {
    label: "recd",
    icon: "/images/projects/recd/icon.png",
    title: "recd",
    hint: "Coming soon",
    width: 720,
    height: 480,
    minWidth: 420,
    minHeight: 320,
    x: 240,
    y: 60,
  },
};

/** tabl and recd are kept for later but not on the desktop. */
const HIDDEN_APPS: AppId[] = ["tabl", "recd"];
const APP_IDS = (Object.keys(APP_CONFIG) as AppId[]).filter((id) => !HIDDEN_APPS.includes(id));

const SECRETARYAT_AUTO_OPEN_KEY = "secretaryat-desktop-auto-opened";
const SECRETARYAT_AUTO_OPEN_DELAY_MS = 1000;
const SECRETARYAT_ASPECT = 880 / 648;
const SECRETARYAT_TOP_INSET = 24;
/** Dock offset (28px) + dock height (~88px) + breathing room (12px). */
const SECRETARYAT_BOTTOM_INSET = 140;
const SECRETARYAT_SIDE_INSET = 32;
const SECRETARYAT_FIT_SCALE = 0.9;

function fitSecretaryatWindow(canvasWidth: number, canvasHeight: number) {
  const { minWidth, minHeight } = APP_CONFIG.secretaryat;
  const availableHeight = canvasHeight - SECRETARYAT_TOP_INSET - SECRETARYAT_BOTTOM_INSET;
  const availableWidth = canvasWidth - SECRETARYAT_SIDE_INSET * 2;

  let height = Math.max(minHeight, availableHeight);
  let width = Math.round(height * SECRETARYAT_ASPECT);

  if (width > availableWidth) {
    width = availableWidth;
    height = Math.round(width / SECRETARYAT_ASPECT);
  }

  width = Math.round(Math.max(minWidth, Math.min(width, availableWidth)) * SECRETARYAT_FIT_SCALE);
  height = Math.round(Math.max(minHeight, Math.min(height, availableHeight)) * SECRETARYAT_FIT_SCALE);

  // A phone is narrower than the window's minimum: fill the width instead.
  if (canvasWidth < ICON_GRID_MAX_WIDTH) {
    width = canvasWidth - 16;
    height = Math.min(Math.round(width / SECRETARYAT_ASPECT) + 80, canvasHeight - 140);
    return { x: 8, y: 8, width, height };
  }

  return {
    x: Math.max(SECRETARYAT_SIDE_INSET, Math.round((canvasWidth - width) / 2)),
    y: SECRETARYAT_TOP_INSET + Math.round((availableHeight - height) / 2),
    width,
    height,
  };
}

/** A plain mailto, so it opens whatever mail app the visitor uses (not only Gmail). */
const MAILTO_URL = `mailto:${ABOUT.connect.email}`;

const INITIAL_APP_WINDOWS: Record<AppId, WindowState> = {
  secretaryat: { open: false, minimized: false, zIndex: 10 },
  deskkeeper: { open: false, minimized: false, zIndex: 11 },
  tabl: { open: false, minimized: false, zIndex: 12 },
  scral: { open: false, minimized: false, zIndex: 13 },
  recd: { open: false, minimized: false, zIndex: 14 },
};

const INITIAL_FOLDER_WINDOWS: Record<FolderId, WindowState> = {
  paintings: { open: false, minimized: false, zIndex: 5 },
  illustrations: { open: false, minimized: false, zIndex: 6 },
  journalism: { open: false, minimized: false, zIndex: 7 },
};

const INITIAL_APP_SIZES = {
  secretaryat: {
    width: APP_CONFIG.secretaryat.width,
    height: APP_CONFIG.secretaryat.height,
  },
  deskkeeper: {
    width: APP_CONFIG.deskkeeper.width,
    height: APP_CONFIG.deskkeeper.height,
  },
  tabl: {
    width: APP_CONFIG.tabl.width,
    height: APP_CONFIG.tabl.height,
  },
  scral: {
    width: APP_CONFIG.scral.width,
    height: APP_CONFIG.scral.height,
  },
  recd: {
    width: APP_CONFIG.recd.width,
    height: APP_CONFIG.recd.height,
  },
} as const;

const INITIAL_FOLDER_SIZES = Object.fromEntries(
  FOLDER_IDS.map((id) => [id, { width: DESKTOP_FOLDERS[id].width, height: DESKTOP_FOLDERS[id].height }]),
) as Record<FolderId, { width: number; height: number }>;

const INITIAL_APP_POSITIONS = {
  secretaryat: { x: APP_CONFIG.secretaryat.x, y: APP_CONFIG.secretaryat.y },
  deskkeeper: { x: APP_CONFIG.deskkeeper.x, y: APP_CONFIG.deskkeeper.y },
  tabl: { x: APP_CONFIG.tabl.x, y: APP_CONFIG.tabl.y },
  scral: { x: APP_CONFIG.scral.x, y: APP_CONFIG.scral.y },
  recd: { x: APP_CONFIG.recd.x, y: APP_CONFIG.recd.y },
} as const;

const INITIAL_FOLDER_WINDOW_POSITIONS = Object.fromEntries(
  FOLDER_IDS.map((id) => [id, { x: DESKTOP_FOLDERS[id].windowX, y: DESKTOP_FOLDERS[id].windowY }]),
) as Record<FolderId, { x: number; y: number }>;

/** Room under the lowest folder for its label and the iterations link. */
const FOLDER_BOTTOM_CLEARANCE = 170;

function computeFolderIconPositions(
  canvasWidth: number,
  canvasHeight: number,
): Record<FolderId, { x: number; y: number }> {
  // On a short desktop the column moves up as one, keeping its spacing.
  const lowest = Math.max(...FOLDER_IDS.map((id) => DESKTOP_FOLDERS[id].iconY));
  const lift = Math.max(0, lowest - (canvasHeight - FOLDER_BOTTOM_CLEARANCE));
  return FOLDER_IDS.reduce(
    (acc, id) => {
      const folder = DESKTOP_FOLDERS[id];
      acc[id] = {
        x: canvasWidth - folder.iconRight - 80,
        y: Math.max(8, folder.iconY - lift),
      };
      return acc;
    },
    {} as Record<FolderId, { x: number; y: number }>,
  );
}

/** Narrower than this, the scattered icons would overlap or run off the side. */
const ICON_GRID_MAX_WIDTH = 640;
const ICON_GRID = { columns: 3, top: 20, side: 10, rowHeight: 104 };

/** Phones: every icon in a three-column grid, projects first, then the folders on their own row. */
function computeIconGrid(canvasWidth: number) {
  const slots = DESKTOP_PROJECT_IDS.length;
  const { columns, top, side, rowHeight } = ICON_GRID;
  const cell = (canvasWidth - side * 2) / columns;
  const place = (index: number, iconWidth: number) => ({
    x: Math.round(side + cell * (index % columns) + (cell - iconWidth) / 2),
    y: top + Math.floor(index / columns) * rowHeight,
  });
  // About me takes the cell after the projects, so the folders start on the row after it.
  const folderStart = Math.ceil((slots + 1) / columns) * columns;
  return {
    // Takes the cell left over after the projects.
    about: place(slots, 92),
    projects: Object.fromEntries(
      DESKTOP_PROJECT_IDS.map((id, index) => [id, place(index, 92)]),
    ) as Record<DesktopProjectId, { x: number; y: number }>,
    folders: Object.fromEntries(
      FOLDER_IDS.map((id, index) => [id, place(folderStart + index, 80)]),
    ) as Record<FolderId, { x: number; y: number }>,
  };
}

const INITIAL_FOLDER_ICON_Z: Record<FolderId, number> = {
  paintings: 8,
  illustrations: 9,
  journalism: 10,
};

const INITIAL_PROJECT_WINDOWS = Object.fromEntries(
  DESKTOP_PROJECT_IDS.map((id) => [id, { open: false, minimized: false, zIndex: 3 }]),
) as Record<DesktopProjectId, WindowState>;

const INITIAL_PROJECT_SIZES = Object.fromEntries(
  DESKTOP_PROJECT_IDS.map((id) => [
    id,
    { width: DESKTOP_PROJECTS[id].width, height: DESKTOP_PROJECTS[id].height },
  ]),
) as Record<DesktopProjectId, { width: number; height: number }>;

const INITIAL_PROJECT_WINDOW_POSITIONS = Object.fromEntries(
  DESKTOP_PROJECT_IDS.map((id) => [
    id,
    { x: DESKTOP_PROJECTS[id].windowX, y: DESKTOP_PROJECTS[id].windowY },
  ]),
) as Record<DesktopProjectId, { x: number; y: number }>;

const INITIAL_PROJECT_ICON_POSITIONS = Object.fromEntries(
  DESKTOP_PROJECT_IDS.map((id) => [
    id,
    { x: DESKTOP_PROJECTS[id].iconX, y: DESKTOP_PROJECTS[id].iconY },
  ]),
) as Record<DesktopProjectId, { x: number; y: number }>;

const INITIAL_PROJECT_ICON_Z = Object.fromEntries(
  DESKTOP_PROJECT_IDS.map((id, index) => [id, index + 1]),
) as Record<DesktopProjectId, number>;

const RESUME_WINDOW_DEFAULT = {
  width: 680,
  height: 820,
  minWidth: 420,
  minHeight: 360,
  x: 240,
  y: 56,
};

const ABOUT_FILE_DEFAULT = {
  iconX: 48,
  iconY: 52,
  windowX: 200,
  windowY: 88,
  width: 420,
  height: 360,
  minWidth: 320,
  minHeight: 260,
};

/** With the sky, "About me" joins the project icons, in the gap they leave, and shows a photo. */
const ABOUT_ICON_ON_SKY = { x: 96, y: 420 };
const ABOUT_SIZE_ON_SKY = { width: 440, height: 520 };

/** The dock icon that lets the birds in the wallpaper hear the room. */
const CHIRPET_ID = "chirpet";

/** The sky's three switches, above the dock. */
function ChirpetControls({
  listening,
  asking,
  onListen,
  lines,
  onLines,
  night,
  onNight,
}: {
  listening: boolean;
  asking: boolean;
  onListen: () => void;
  lines: boolean;
  onLines: () => void;
  night: boolean;
  onNight: () => void;
}) {
  return (
    <div className="chirpet-controls" role="group" aria-label="The birds">
      <button type="button" aria-pressed={listening} disabled={asking} onClick={onListen}>
        <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
          <rect x="5.5" y="1.5" width="5" height="8.5" rx="2.5" />
          <path d="M3 7.5a5 5 0 0 0 10 0M8 12.5v2" strokeLinecap="round" />
        </svg>
        {listening ? "Stop listening" : asking ? "Opening the mic…" : "Listen"}
      </button>
      <button type="button" aria-pressed={lines} onClick={onLines}>
        <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M1.5 8c1.5-4 3-4 4.3 0s2.9 4 4.4 0 2.8-4 4.3 0" strokeLinecap="round" />
        </svg>
        {lines ? "Hide visualizer" : "Visualize your audio"}
      </button>
      <button type="button" aria-pressed={night} onClick={onNight}>
        <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
          {night ? (
            <>
              <circle cx="8" cy="8" r="3" />
              <path
                d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1"
                strokeLinecap="round"
              />
            </>
          ) : (
            <path d="M13.5 9.6A5.5 5.5 0 0 1 6.4 2.5a5.5 5.5 0 1 0 7.1 7.1Z" strokeLinejoin="round" />
          )}
        </svg>
        {night ? "Day mode" : "Night mode"}
      </button>
    </div>
  );
}

const CHIRPET_HINT = "Let the birds hear you. Talk, or play some music.";
const CHIRPET_ERRORS: Record<string, string> = {
  NotAllowedError: "The microphone is blocked. Allow it in your browser, then click Chirpet again.",
  NotFoundError: "No microphone was found.",
  insecure: "The microphone needs a secure address.",
  loading: "The birds are still on their way. Try again in a moment.",
};

const WELCOME_WINDOW_DEFAULT = {
  width: 420,
  height: 200,
  minWidth: 300,
  minHeight: 160,
  x: 120,
  y: 120,
};

const STABLE_WINDOW_DEFAULT = {
  width: 300,
  height: 480,
  minWidth: 240,
  minHeight: 280,
  x: 160,
  y: 88,
};

/** Stable sits on Secretaryat's right edge, overlapping slightly below the header. */
const STABLE_TOP_INSET = 40;
const STABLE_OVERLAP = 48;
const STABLE_WIDTH_RATIO = 0.34;
const STABLE_MIN_WIDTH = 240;
const STABLE_MAX_WIDTH = 320;

function fitStableBesideSecretaryat(
  secretaryatPosition: { x: number; y: number },
  secretaryatSize: { width: number; height: number },
  canvasWidth: number,
  canvasHeight: number,
) {
  const width = Math.round(
    Math.max(STABLE_MIN_WIDTH, Math.min(STABLE_MAX_WIDTH, secretaryatSize.width * STABLE_WIDTH_RATIO)),
  );
  const height = Math.max(STABLE_WINDOW_DEFAULT.minHeight, secretaryatSize.height - STABLE_TOP_INSET);
  const x = secretaryatPosition.x + secretaryatSize.width - STABLE_OVERLAP;
  const y = secretaryatPosition.y + STABLE_TOP_INSET;

  return {
    width,
    height,
    x: Math.max(8, Math.min(x, canvasWidth - width - 8)),
    y: Math.max(8, Math.min(y, canvasHeight - height - SECRETARYAT_BOTTOM_INSET)),
  };
}

type DesktopShellProps = {
  openSecretaryatOnLoad?: boolean;
  showMenuBar?: boolean;
  showAboutFile?: boolean;
  showIterations?: boolean;
  /** What's behind the icons: the photo, or a live sky with Chirpet's birds. */
  wallpaper?: "photo" | "chirpet";
  /** A place name in the top corner of the screen. */
  location?: string;
  /** A note that opens front and center, closes, and comes back from the top-left corner. */
  welcome?: { title: string; body: string | string[]; reopenLabel: string };
};

export function DesktopShell({
  openSecretaryatOnLoad = false,
  showMenuBar = false,
  showAboutFile = false,
  showIterations = false,
  wallpaper = "photo",
  location,
  welcome,
}: DesktopShellProps) {
  const hasSky = wallpaper === "chirpet";
  const [lines, setLines] = useState(false);
  const [night, setNight] = useState(false);

  const chirpetRef = useRef<ChirpetHandle>(null);
  const [chirpetState, setChirpetState] = useState<"off" | "asking" | "on">("off");
  const [notice, setNotice] = useState("");
  const [appWindows, setAppWindows] = useState(INITIAL_APP_WINDOWS);
  const [folderWindows, setFolderWindows] = useState(INITIAL_FOLDER_WINDOWS);
  const [appSizes, setAppSizes] = useState(INITIAL_APP_SIZES);
  const [folderSizes, setFolderSizes] = useState(INITIAL_FOLDER_SIZES);
  const [appPositions, setAppPositions] = useState(INITIAL_APP_POSITIONS);
  const [folderWindowPositions, setFolderWindowPositions] = useState(INITIAL_FOLDER_WINDOW_POSITIONS);
  const [folderIconPositions, setFolderIconPositions] = useState<Record<FolderId, { x: number; y: number }> | null>(
    null,
  );
  const [folderIconZ, setFolderIconZ] = useState(INITIAL_FOLDER_ICON_Z);
  const [projectWindows, setProjectWindows] = useState(INITIAL_PROJECT_WINDOWS);
  const [projectSizes, setProjectSizes] = useState(INITIAL_PROJECT_SIZES);
  const [projectWindowPositions, setProjectWindowPositions] = useState(INITIAL_PROJECT_WINDOW_POSITIONS);
  const [projectIconPositions, setProjectIconPositions] = useState(INITIAL_PROJECT_ICON_POSITIONS);
  const [projectIconZ, setProjectIconZ] = useState(INITIAL_PROJECT_ICON_Z);
  const [resumeWindow, setResumeWindow] = useState<WindowState>({
    open: false,
    minimized: false,
    zIndex: 14,
  });
  const [resumeSize, setResumeSize] = useState({
    width: RESUME_WINDOW_DEFAULT.width,
    height: RESUME_WINDOW_DEFAULT.height,
  });
  const [resumePosition, setResumePosition] = useState({
    x: RESUME_WINDOW_DEFAULT.x,
    y: RESUME_WINDOW_DEFAULT.y,
  });
  const [aboutWindow, setAboutWindow] = useState<WindowState>({
    open: false,
    minimized: false,
    zIndex: 13,
  });
  const [aboutSize, setAboutSize] = useState(
    hasSky
      ? ABOUT_SIZE_ON_SKY
      : { width: ABOUT_FILE_DEFAULT.width, height: ABOUT_FILE_DEFAULT.height },
  );
  const [aboutPosition, setAboutPosition] = useState({
    x: ABOUT_FILE_DEFAULT.windowX,
    // The taller window with the photo starts higher, to clear the dock.
    y: hasSky ? 44 : ABOUT_FILE_DEFAULT.windowY,
  });
  const [aboutIconPosition, setAboutIconPosition] = useState(
    hasSky ? ABOUT_ICON_ON_SKY : { x: ABOUT_FILE_DEFAULT.iconX, y: ABOUT_FILE_DEFAULT.iconY },
  );
  const [aboutIconZ, setAboutIconZ] = useState(0);
  // The sky's desktop starts clear unless it was given a note to show.
  const [welcomeWindow, setWelcomeWindow] = useState<WindowState>({
    open: !hasSky || Boolean(welcome),
    minimized: false,
    zIndex: 20,
  });
  const [stableWindow, setStableWindow] = useState<WindowState>({
    open: false,
    minimized: false,
    zIndex: 15,
  });
  const [stableSize, setStableSize] = useState({
    width: STABLE_WINDOW_DEFAULT.width,
    height: STABLE_WINDOW_DEFAULT.height,
  });
  const [stablePosition, setStablePosition] = useState({
    x: STABLE_WINDOW_DEFAULT.x,
    y: STABLE_WINDOW_DEFAULT.y,
  });
  const [escapePayload, setEscapePayload] = useState<HorseEscapePayload | null>(null);
  const zCounter = useRef(12);
  const folderIconZCounter = useRef(10);
  const projectIconZCounter = useRef(DESKTOP_PROJECT_IDS.length);
  const aboutIconZCounter = useRef(0);
  const appSizesRef = useRef(appSizes);
  const appPositionsRef = useRef(appPositions);
  const stableSizeRef = useRef(stableSize);
  const stablePositionRef = useRef(stablePosition);
  const resizeSession = useRef<{
    width: number;
    height: number;
    clientX: number;
    clientY: number;
  } | null>(null);
  const dragSession = useRef<{
    originX: number;
    originY: number;
    clientX: number;
    clientY: number;
  } | null>(null);
  const stableResizeSession = useRef<{
    width: number;
    height: number;
    clientX: number;
    clientY: number;
  } | null>(null);
  const stableDragSession = useRef<{
    originX: number;
    originY: number;
    clientX: number;
    clientY: number;
  } | null>(null);
  const secretaryatIframeRef = useRef<HTMLIFrameElement>(null);
  const secretaryatAutoOpenedRef = useRef(false);
  const stableIframeRef = useRef<HTMLIFrameElement>(null);
  const stableWindowRef = useRef(stableWindow);
  const canvasRef = useRef<HTMLDivElement>(null);
  const iconsPlacedRef = useRef(false);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });

  appSizesRef.current = appSizes;
  appPositionsRef.current = appPositions;
  stableSizeRef.current = stableSize;
  stablePositionRef.current = stablePosition;
  stableWindowRef.current = stableWindow;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const syncCanvas = () => {
      setCanvasSize({
        width: canvas.clientWidth,
        height: canvas.clientHeight,
      });
      // Once only, so icons the visitor has moved stay where they put them.
      if (iconsPlacedRef.current || !canvas.clientWidth) return;
      iconsPlacedRef.current = true;
      if (canvas.clientWidth < ICON_GRID_MAX_WIDTH) {
        const grid = computeIconGrid(canvas.clientWidth);
        setProjectIconPositions(grid.projects);
        setFolderIconPositions(grid.folders);
        setAboutIconPosition(grid.about);
        setAboutPosition({ x: 8, y: 8 });
        setAboutSize((size) => ({
          width: Math.min(size.width, canvas.clientWidth - 16),
          height: Math.min(size.height, canvas.clientHeight - 140),
        }));
        // The dock's app windows are wider than a phone: fit them to it too.
        setAppPositions((prev) =>
          Object.fromEntries(Object.keys(prev).map((id) => [id, { x: 8, y: 8 }])) as typeof prev,
        );
        setAppSizes((prev) =>
          Object.fromEntries(
            Object.entries(prev).map(([id, size]) => [
              id,
              {
                width: Math.min(size.width, canvas.clientWidth - 16),
                height: Math.min(size.height, canvas.clientHeight - 140),
              },
            ]),
          ) as typeof prev,
        );
      } else {
        setFolderIconPositions(computeFolderIconPositions(canvas.clientWidth, canvas.clientHeight));
      }
    };

    syncCanvas();
    const observer = new ResizeObserver(syncCanvas);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!openSecretaryatOnLoad || canvasSize.width === 0 || canvasSize.height === 0) return;
    if (secretaryatAutoOpenedRef.current) return;
    if (sessionStorage.getItem(SECRETARYAT_AUTO_OPEN_KEY) === "1") return;

    const timer = window.setTimeout(() => {
      if (secretaryatAutoOpenedRef.current) return;
      if (sessionStorage.getItem(SECRETARYAT_AUTO_OPEN_KEY) === "1") return;

      secretaryatAutoOpenedRef.current = true;
      sessionStorage.setItem(SECRETARYAT_AUTO_OPEN_KEY, "1");

      const frame = fitSecretaryatWindow(canvasSize.width, canvasSize.height);
      setAppSizes((prev) => ({
        ...prev,
        secretaryat: { width: frame.width, height: frame.height },
      }));
      setAppPositions((prev) => ({
        ...prev,
        secretaryat: { x: frame.x, y: frame.y },
      }));
      setAppWindows((prev) => ({
        ...prev,
        secretaryat: { open: true, minimized: false, zIndex: nextZIndex() },
      }));
    }, SECRETARYAT_AUTO_OPEN_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [openSecretaryatOnLoad, canvasSize.width, canvasSize.height]);

  useEffect(() => {
    if (!appWindows.secretaryat.open || canvasSize.width === 0 || canvasSize.height === 0) return;

    const frame = fitSecretaryatWindow(canvasSize.width, canvasSize.height);
    setAppSizes((prev) => ({
      ...prev,
      secretaryat: { width: frame.width, height: frame.height },
    }));
    setAppPositions((prev) => ({
      ...prev,
      secretaryat: { x: frame.x, y: frame.y },
    }));
  }, [appWindows.secretaryat.open, canvasSize.width, canvasSize.height]);

  useLayoutEffect(() => {
    if (!stableWindow.open || stableWindow.minimized) return;
    if (canvasSize.width === 0 || canvasSize.height === 0) return;

    const layout = fitStableBesideSecretaryat(
      appPositions.secretaryat,
      appSizes.secretaryat,
      canvasSize.width,
      canvasSize.height,
    );

    setStableSize((prev) =>
      prev.width === layout.width && prev.height === layout.height
        ? prev
        : { width: layout.width, height: layout.height },
    );
    setStablePosition((prev) =>
      prev.x === layout.x && prev.y === layout.y ? prev : { x: layout.x, y: layout.y },
    );
  }, [
    stableWindow.open,
    stableWindow.minimized,
    appPositions.secretaryat.x,
    appPositions.secretaryat.y,
    appSizes.secretaryat.width,
    appSizes.secretaryat.height,
    canvasSize.width,
    canvasSize.height,
  ]);

  const nextZIndex = () => {
    zCounter.current += 1;
    return zCounter.current;
  };

  const bringAppToFront = useCallback((id: AppId) => {
    const zIndex = nextZIndex();
    setAppWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], zIndex },
    }));
  }, []);

  const bringFolderToFront = useCallback((id: FolderId) => {
    const zIndex = nextZIndex();
    setFolderWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], zIndex },
    }));
  }, []);

  const bringFolderIconToFront = useCallback((id: FolderId) => {
    folderIconZCounter.current += 1;
    const zIndex = folderIconZCounter.current;
    setFolderIconZ((prev) => ({
      ...prev,
      [id]: zIndex,
    }));
  }, []);

  const updateFolderIconPosition = useCallback((id: FolderId, x: number, y: number) => {
    setFolderIconPositions((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        [id]: { x, y },
      };
    });
  }, []);

  const bringProjectIconToFront = useCallback((id: DesktopProjectId) => {
    projectIconZCounter.current += 1;
    const zIndex = projectIconZCounter.current;
    setProjectIconZ((prev) => ({
      ...prev,
      [id]: zIndex,
    }));
  }, []);

  const updateProjectIconPosition = useCallback((id: DesktopProjectId, x: number, y: number) => {
    setProjectIconPositions((prev) => ({
      ...prev,
      [id]: { x, y },
    }));
  }, []);

  const openProjectInTab = useCallback((slug: string, href?: string) => {
    window.open(href ?? workHref(slug), "_blank", "noopener,noreferrer");
  }, []);

  const bringProjectToFront = useCallback((id: DesktopProjectId) => {
    const zIndex = nextZIndex();
    setProjectWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], zIndex },
    }));
  }, []);

  const openProject = useCallback((id: DesktopProjectId) => {
    const zIndex = nextZIndex();
    setProjectWindows((prev) => {
      const current = prev[id];
      if (!current.open) {
        return {
          ...prev,
          [id]: { open: true, minimized: false, zIndex },
        };
      }
      return {
        ...prev,
        [id]: { ...current, minimized: false, zIndex },
      };
    });
  }, []);

  const closeProject = useCallback((id: DesktopProjectId) => {
    setProjectWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], open: false, minimized: false },
    }));
  }, []);

  const minimizeProject = useCallback((id: DesktopProjectId) => {
    setProjectWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], minimized: true },
    }));
  }, []);

  const openResume = useCallback(() => {
    const zIndex = nextZIndex();
    // Taller than a small display, so keep the bottom edge reachable.
    const canvas = canvasRef.current;
    if (canvas) {
      const height = canvas.clientHeight - RESUME_WINDOW_DEFAULT.y - 16;
      setResumeSize((prev) => ({
        ...prev,
        height: Math.max(RESUME_WINDOW_DEFAULT.minHeight, Math.min(prev.height, height)),
      }));
    }
    setResumeWindow((prev) => ({
      ...prev,
      open: true,
      minimized: false,
      zIndex,
    }));
  }, []);

  const closeResume = useCallback(() => {
    setResumeWindow((prev) => ({
      ...prev,
      open: false,
      minimized: false,
    }));
  }, []);

  const minimizeResume = useCallback(() => {
    setResumeWindow((prev) => ({
      ...prev,
      minimized: true,
    }));
  }, []);

  const bringResumeToFront = useCallback(() => {
    const zIndex = nextZIndex();
    setResumeWindow((prev) => ({
      ...prev,
      zIndex,
    }));
  }, []);

  const openResumeInTab = useCallback(() => {
    window.open(ABOUT.connect.resume.href, "_blank", "noopener,noreferrer");
  }, []);

  const scrollToIntro = useCallback(() => {
    document.getElementById("intro")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const openAbout = useCallback(() => {
    const zIndex = nextZIndex();
    setAboutWindow((prev) => ({
      ...prev,
      open: true,
      minimized: false,
      zIndex,
    }));
  }, []);

  const closeAbout = useCallback(() => {
    setAboutWindow((prev) => ({
      ...prev,
      open: false,
      minimized: false,
    }));
  }, []);

  const minimizeAbout = useCallback(() => {
    setAboutWindow((prev) => ({
      ...prev,
      minimized: true,
    }));
  }, []);

  const bringAboutToFront = useCallback(() => {
    const zIndex = nextZIndex();
    setAboutWindow((prev) => ({
      ...prev,
      zIndex,
    }));
  }, []);

  const bringAboutIconToFront = useCallback(() => {
    aboutIconZCounter.current += 1;
    setAboutIconZ(aboutIconZCounter.current);
  }, []);

  const closeWelcome = useCallback(() => {
    setWelcomeWindow((prev) => ({
      ...prev,
      open: false,
      minimized: false,
    }));
  }, []);

  // The Welcome card can be dragged anywhere; a click elsewhere on the desktop puts it away.
  const welcomeRef = useRef<HTMLElement>(null);
  const welcomeLayerRef = useRef<HTMLDivElement>(null);
  const welcomeShown = welcomeWindow.open && !welcomeWindow.minimized;

  // On wider screens, center the welcome card in the open sky between the top
  // of the screen and the bird controls above the dock.
  useLayoutEffect(() => {
    const layer = welcomeLayerRef.current;
    if (!layer || !welcomeShown) return;
    const wide = window.matchMedia("(min-width: 641px)");
    const place = () => {
      const controls = layer.parentElement?.querySelector(".chirpet-controls") ?? layer.closest(".desktop-shell")?.querySelector(".chirpet-controls");
      if (!wide.matches || !controls) {
        layer.style.removeProperty("padding-top");
        layer.style.removeProperty("padding-bottom");
        return;
      }
      const box = layer.getBoundingClientRect();
      const screenTop = (layer.closest(".desktop-shell") ?? layer).getBoundingClientRect().top;
      const scale = box.height / (layer.offsetHeight || box.height) || 1;
      // Card middle = middle of (screen top … controls top).
      const gap = (box.top + box.bottom - screenTop - controls.getBoundingClientRect().top) / scale;
      layer.style.paddingTop = "0px";
      layer.style.paddingBottom = `${Math.max(0, Math.round(gap))}px`;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(layer);
    wide.addEventListener("change", place);
    return () => {
      observer.disconnect();
      wide.removeEventListener("change", place);
    };
  }, [welcomeShown]);
  const [welcomeOffset, setWelcomeOffset] = useState({ x: 0, y: 0 });
  const welcomeDrag = useRef<{ x: number; y: number; scale: number } | null>(null);

  const startWelcomeDrag = useCallback((event: React.PointerEvent<HTMLElement>) => {
    if (event.button !== 0 || (event.target as HTMLElement).closest("button")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    welcomeDrag.current = { x: event.clientX, y: event.clientY, scale: renderedScale(event.currentTarget) };
  }, []);

  const moveWelcome = useCallback((event: React.PointerEvent<HTMLElement>) => {
    const drag = welcomeDrag.current;
    if (!drag) return;
    const dx = (event.clientX - drag.x) / drag.scale;
    const dy = (event.clientY - drag.y) / drag.scale;
    drag.x = event.clientX;
    drag.y = event.clientY;
    setWelcomeOffset((at) => ({ x: at.x + dx, y: at.y + dy }));
  }, []);

  const endWelcomeDrag = useCallback(() => {
    welcomeDrag.current = null;
  }, []);

  const closeWelcomeFromOutside = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (!welcomeWindow.open || welcomeWindow.minimized) return;
      if (welcomeRef.current?.contains(event.target as Node)) return;
      // Its own button in the corner opens and closes it.
      if ((event.target as HTMLElement).closest(".desktop-reopen")) return;
      closeWelcome();
    },
    [closeWelcome, welcomeWindow.minimized, welcomeWindow.open],
  );

  const minimizeWelcome = useCallback(() => {
    setWelcomeWindow((prev) => ({
      ...prev,
      minimized: true,
    }));
  }, []);

  const stopChirpet = useCallback(() => {
    chirpetRef.current?.stop();
    setChirpetState("off");
    setNotice("");
  }, []);

  const toggleChirpet = useCallback(async () => {
    if (chirpetState === "asking") return;
    if (chirpetState === "on") {
      stopChirpet();
      return;
    }
    setChirpetState("asking");
    setNotice("");
    try {
      await chirpetRef.current?.listen();
      setChirpetState("on");
      setNotice("Chirpet is listening. Talk, or play some music.");
    } catch (error) {
      const { name, message } = error as Error;
      setChirpetState("off");
      setNotice(CHIRPET_ERRORS[name] ?? CHIRPET_ERRORS[message] ?? "The microphone did not open.");
    }
  }, [chirpetState, stopChirpet]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 7000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const launchApp = useCallback((id: string) => {
    if (id === CHIRPET_ID) {
      void toggleChirpet();
      return;
    }
    if (id === "linkedin") {
      window.open(ABOUT.connect.linkedin.href, "_blank", "noopener,noreferrer");
      return;
    }
    if (id === "gmail") {
      window.location.href = MAILTO_URL;
      return;
    }
    if (id === "resume") {
      openResume();
      return;
    }

    const appId = id as AppId;
    const zIndex = nextZIndex();
    setAppWindows((prev) => {
      const current = prev[appId];
      if (!current.open) {
        return {
          ...prev,
          [appId]: { open: true, minimized: false, zIndex },
        };
      }
      return {
        ...prev,
        [appId]: { ...current, minimized: false, zIndex },
      };
    });
  }, [openResume, toggleChirpet]);

  const openFolder = useCallback((id: FolderId) => {
    const zIndex = nextZIndex();
    setFolderWindows((prev) => {
      const current = prev[id];
      if (!current.open) {
        return {
          ...prev,
          [id]: { open: true, minimized: false, zIndex },
        };
      }
      return {
        ...prev,
        [id]: { ...current, minimized: false, zIndex },
      };
    });
  }, []);

  const closeApp = useCallback((id: AppId) => {
    setAppWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], open: false, minimized: false },
    }));
  }, []);

  const closeFolder = useCallback((id: FolderId) => {
    setFolderWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], open: false, minimized: false },
    }));
  }, []);

  const minimizeApp = useCallback((id: AppId) => {
    setAppWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], minimized: true },
    }));
  }, []);

  const minimizeFolder = useCallback((id: FolderId) => {
    setFolderWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], minimized: true },
    }));
  }, []);

  const toggleStableWindow = useCallback(() => {
    const prev = stableWindowRef.current;
    if (prev.open && !prev.minimized) {
      setStableWindow({ ...prev, open: false, minimized: false });
      return;
    }

    const canvas = canvasRef.current;
    if (canvas) {
      const layout = fitStableBesideSecretaryat(
        appPositionsRef.current.secretaryat,
        appSizesRef.current.secretaryat,
        canvas.clientWidth,
        canvas.clientHeight,
      );
      setStableSize({ width: layout.width, height: layout.height });
      setStablePosition({ x: layout.x, y: layout.y });
    }

    setStableWindow({ open: true, minimized: false, zIndex: nextZIndex() });
  }, []);

  const closeStableWindow = useCallback(() => {
    setStableWindow((prev) => ({
      ...prev,
      open: false,
      minimized: false,
    }));
  }, []);

  const minimizeStableWindow = useCallback(() => {
    setStableWindow((prev) => ({
      ...prev,
      minimized: true,
    }));
  }, []);

  const bringStableToFront = useCallback(() => {
    setStableWindow((prev) => ({
      ...prev,
      zIndex: nextZIndex(),
    }));
  }, []);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const displayScale = renderedScale(canvasRef.current);
      if (event.data?.type === "secretaryat-window") {
        if (event.data.action === "minimize") minimizeApp("secretaryat");
        if (event.data.action === "close") closeApp("secretaryat");
        if (event.data.action === "toggle-stable") toggleStableWindow();
        if (event.data.action === "escape-horse" && event.data.payload) {
          // The app reports where the horse is in its own frame; place it on the page.
          const payload = event.data.payload as HorseEscapePayload;
          const frame = secretaryatIframeRef.current;
          const rect = frame?.getBoundingClientRect();
          const scale = renderedScale(frame);
          setEscapePayload({
            ...payload,
            viewportX: (rect?.left ?? 0) + payload.viewportX * scale,
            viewportY: (rect?.top ?? 0) + payload.viewportY * scale,
          });
        }
        if (event.data.action === "resize-start") {
          resizeSession.current = {
            width: appSizesRef.current.secretaryat.width,
            height: appSizesRef.current.secretaryat.height,
            clientX: event.data.clientX ?? 0,
            clientY: event.data.clientY ?? 0,
          };
        }
        if (event.data.action === "resize" && resizeSession.current) {
          const { minWidth, minHeight } = APP_CONFIG.secretaryat;
          setAppSizes((prev) => ({
            ...prev,
            secretaryat: {
              width: Math.max(minWidth, resizeSession.current!.width + (event.data.deltaX ?? 0)),
              height: Math.max(minHeight, resizeSession.current!.height + (event.data.deltaY ?? 0)),
            },
          }));
        }
        if (event.data.action === "drag-start") {
          dragSession.current = {
            originX: appPositionsRef.current.secretaryat.x,
            originY: appPositionsRef.current.secretaryat.y,
            clientX: event.data.clientX ?? 0,
            clientY: event.data.clientY ?? 0,
          };
        }
        if (event.data.action === "drag" && dragSession.current) {
          const session = dragSession.current;
          const nextX = session.originX + ((event.data.clientX ?? session.clientX) - session.clientX) / displayScale;
          const nextY = Math.max(
            8,
            session.originY + ((event.data.clientY ?? session.clientY) - session.clientY) / displayScale,
          );
          setAppPositions((prev) => ({
            ...prev,
            secretaryat: { x: nextX, y: nextY },
          }));
        }
        if (event.data.action === "drag-end") {
          dragSession.current = null;
        }
        return;
      }

      if (event.data?.type !== "stable-window") return;
      if (event.data.action === "minimize") minimizeStableWindow();
      if (event.data.action === "close") closeStableWindow();
      if (event.data.action === "resize-start") {
        stableResizeSession.current = {
          width: stableSizeRef.current.width,
          height: stableSizeRef.current.height,
          clientX: event.data.clientX ?? 0,
          clientY: event.data.clientY ?? 0,
        };
      }
      if (event.data.action === "resize" && stableResizeSession.current) {
        setStableSize({
          width: Math.max(STABLE_WINDOW_DEFAULT.minWidth, stableResizeSession.current.width + (event.data.deltaX ?? 0)),
          height: Math.max(STABLE_WINDOW_DEFAULT.minHeight, stableResizeSession.current.height + (event.data.deltaY ?? 0)),
        });
      }
      if (event.data.action === "drag-start") {
        stableDragSession.current = {
          originX: stablePositionRef.current.x,
          originY: stablePositionRef.current.y,
          clientX: event.data.clientX ?? 0,
          clientY: event.data.clientY ?? 0,
        };
      }
      if (event.data.action === "drag" && stableDragSession.current) {
        const session = stableDragSession.current;
        const nextX = session.originX + ((event.data.clientX ?? session.clientX) - session.clientX) / displayScale;
        const nextY = Math.max(
          8,
          session.originY + ((event.data.clientY ?? session.clientY) - session.clientY) / displayScale,
        );
        setStablePosition({ x: nextX, y: nextY });
      }
      if (event.data.action === "drag-end") {
        stableDragSession.current = null;
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [closeApp, closeStableWindow, minimizeApp, minimizeStableWindow, toggleStableWindow]);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (resizeSession.current) {
        const { minWidth, minHeight } = APP_CONFIG.secretaryat;
        const session = resizeSession.current;
        setAppSizes((prev) => ({
          ...prev,
          secretaryat: {
            width: Math.max(minWidth, session.width + (event.clientX - session.clientX)),
            height: Math.max(minHeight, session.height + (event.clientY - session.clientY)),
          },
        }));
        return;
      }

      if (stableResizeSession.current) {
        const session = stableResizeSession.current;
        setStableSize({
          width: Math.max(STABLE_WINDOW_DEFAULT.minWidth, session.width + (event.clientX - session.clientX)),
          height: Math.max(STABLE_WINDOW_DEFAULT.minHeight, session.height + (event.clientY - session.clientY)),
        });
      }
    };

    const onPointerUp = () => {
      resizeSession.current = null;
      stableResizeSession.current = null;
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  const handleEscapeDone = useCallback(() => {
    setEscapePayload(null);
    secretaryatIframeRef.current?.contentWindow?.postMessage(
      { type: "secretaryat-window", action: "escape-done" },
      "*",
    );
  }, []);

  const dockApps: DockApp[] = useMemo(
    () => [
      ...APP_IDS.map((id) => ({
        id,
        label: APP_CONFIG[id].label,
        icon: APP_CONFIG[id].icon,
        hint: APP_CONFIG[id].hint,
        open: appWindows[id].open,
        minimized: appWindows[id].minimized,
      })),
      ...(hasSky
        ? [
            {
              id: CHIRPET_ID,
              label: "Chirpet",
              icon: "/images/projects/chirpet/icon.png",
              hint: chirpetState === "on" ? "Stop listening" : CHIRPET_HINT,
              open: chirpetState === "on",
              minimized: false,
              pressed: chirpetState === "on",
            },
          ]
        : []),
    ],
    [appWindows, chirpetState, hasSky],
  );

  const dockLinks: DockLink[] = useMemo(
    () => [
      // Contact (email, LinkedIn) lives in plain sight at the top of the page; the dock keeps to apps.
      {
        id: "resume",
        label: ABOUT.connect.resume.label,
        open: resumeWindow.open && !resumeWindow.minimized,
      },
    ],
    [resumeWindow.minimized, resumeWindow.open],
  );

  return (
    <DesktopHoverTipProvider>
    <div
      className={`desktop-shell${showMenuBar ? " desktop-shell--menubar" : ""}${hasSky ? " desktop-shell--sky" : ""}${hasSky && night ? " desktop-shell--night" : ""}`}
      id="top"
      aria-label="Desktop portfolio homepage"
      onPointerDownCapture={closeWelcomeFromOutside}
    >
      {hasSky ? (
        // Out of sight, the microphone goes off too: its light in the dock can't be seen.
        <ChirpetWallpaper ref={chirpetRef} onHidden={stopChirpet} night={night} lines={lines} />
      ) : null}
      {showMenuBar ? <DesktopMenuBar /> : null}
      {location ? <p className="desktop-location">{location}</p> : null}
      {welcome ? (
        <button
          type="button"
          className="desktop-reopen"
          aria-expanded={welcomeWindow.open && !welcomeWindow.minimized}
          onClick={() => {
            const showing = welcomeWindow.open && !welcomeWindow.minimized;
            if (!showing) setWelcomeOffset({ x: 0, y: 0 });
            setWelcomeWindow((prev) => ({ ...prev, open: !showing, minimized: false }));
          }}
        >
          {welcome.reopenLabel}
        </button>
      ) : null}
      <div ref={canvasRef} className="desktop-shell__canvas">
        {folderIconPositions
          ? FOLDER_IDS.map((id) => {
              const folder = DESKTOP_FOLDERS[id];
              const iconPosition = folderIconPositions[id];
              return (
                <DesktopFolderIcon
                  key={id}
                  label={folder.label}
                  x={iconPosition.x}
                  y={iconPosition.y}
                  zIndex={folderIconZ[id]}
                  peekUrl={folder.items[0]?.thumb}
                  onOpen={() => openFolder(id)}
                  onFocus={() => bringFolderIconToFront(id)}
                  onPositionChange={(x, y) => updateFolderIconPosition(id, x, y)}
                  boundsWidth={canvasSize.width}
                  boundsHeight={canvasSize.height}
                />
              );
            })
          : null}

        {showAboutFile ? (
          <DesktopFileIcon
            label={hasSky ? "About me" : "About me.txt"}
            thumb={hasSky ? "/images/home-draft/wallpaper.png" : ""}
            hint={hasSky ? undefined : HOME_INTRO.positioning}
            variant={hasSky ? "image" : "text"}
            x={aboutIconPosition.x}
            y={aboutIconPosition.y}
            zIndex={aboutIconZ}
            onOpen={openAbout}
            onOpenInTab={scrollToIntro}
            onFocus={bringAboutIconToFront}
            onPositionChange={(x, y) => setAboutIconPosition({ x, y })}
            boundsWidth={canvasSize.width}
            boundsHeight={canvasSize.height}
          />
        ) : null}

        {DESKTOP_PROJECT_IDS.map((id) => {
          const project = DESKTOP_PROJECTS[id];
          const iconPosition = projectIconPositions[id];
          return (
            <DesktopFileIcon
              key={id}
              label={project.label}
              thumb={project.thumb}
              thumbVideo={project.thumbVideo}
              hint={project.hint}
              x={iconPosition.x}
              y={iconPosition.y}
              zIndex={projectIconZ[id]}
              onOpen={() => openProjectInTab(project.slug, project.href)}
              onOpenInTab={() => openProjectInTab(project.slug, project.href)}
              onFocus={() => bringProjectIconToFront(id)}
              onPositionChange={(x, y) => updateProjectIconPosition(id, x, y)}
              boundsWidth={canvasSize.width}
              boundsHeight={canvasSize.height}
            />
          );
        })}

        {APP_IDS.map((id) => {
          const config = APP_CONFIG[id];
          const state = appWindows[id];
          if (id === "secretaryat") {
            if (!openSecretaryatOnLoad && !state.open) return null;

            const secretaryatHidden = !state.open;

            return (
              <DesktopWindow
                key={id}
                title={config.title}
                width={appSizes[id].width}
                height={appSizes[id].height}
                minWidth={config.minWidth}
                minHeight={config.minHeight}
                x={appPositions[id].x}
                y={appPositions[id].y}
                zIndex={state.zIndex}
                minimized={state.minimized}
                frameless
                className={secretaryatHidden ? "desktop-window--secretaryat-host" : undefined}
                onClose={() => closeApp(id)}
                onMinimize={() => minimizeApp(id)}
                onFocus={() => bringAppToFront(id)}
                onPositionChange={(x, y) =>
                  setAppPositions((prev) => ({
                    ...prev,
                    [id]: { x, y },
                  }))
                }
                onSizeChange={(width, height) =>
                  setAppSizes((prev) => ({
                    ...prev,
                    [id]: { width, height },
                  }))
                }
              >
                <iframe
                  ref={secretaryatIframeRef}
                  title="Secretaryat"
                  className="desktop-window__iframe"
                  src="/apps/secretaryat/index.html?embedded=1&demo=1"
                />
              </DesktopWindow>
            );
          }

          if (!state.open) return null;

          return (
            <DesktopWindow
              key={id}
              title={config.title}
              width={appSizes[id].width}
              height={appSizes[id].height}
              minWidth={config.minWidth}
              minHeight={config.minHeight}
              x={appPositions[id].x}
              y={appPositions[id].y}
              zIndex={state.zIndex}
              minimized={state.minimized}
              contentDraggable={id === "deskkeeper"}
              onClose={() => closeApp(id)}
              onMinimize={() => minimizeApp(id)}
              onFocus={() => bringAppToFront(id)}
              onPositionChange={(x, y) =>
                setAppPositions((prev) => ({
                  ...prev,
                  [id]: { x, y },
                }))
              }
              onSizeChange={(width, height) =>
                setAppSizes((prev) => ({
                  ...prev,
                  [id]: { width, height },
                }))
              }
            >
              {id === "scral" ? (
                <ScralWindowContents />
              ) : id === "recd" ? (
                <RecdWindowContents />
              ) : (
                <DeskkeeperApp />
              )}
            </DesktopWindow>
          );
        })}

        {stableWindow.open ? (
          <DesktopWindow
            key="stable"
            title="Stable"
            width={stableSize.width}
            height={stableSize.height}
            minWidth={STABLE_WINDOW_DEFAULT.minWidth}
            minHeight={STABLE_WINDOW_DEFAULT.minHeight}
            x={stablePosition.x}
            y={stablePosition.y}
            zIndex={stableWindow.zIndex}
            minimized={stableWindow.minimized}
            frameless
            onClose={closeStableWindow}
            onMinimize={minimizeStableWindow}
            onFocus={bringStableToFront}
            onPositionChange={(x, y) => setStablePosition({ x, y })}
            onSizeChange={(width, height) => setStableSize({ width, height })}
          >
            <iframe
              ref={stableIframeRef}
              title="Stable"
              className="desktop-window__iframe"
              src="/apps/secretaryat/stable.html?embedded=1&demo=1"
            />
          </DesktopWindow>
        ) : null}

        {FOLDER_IDS.map((id) => {
          const folder = DESKTOP_FOLDERS[id];
          const state = folderWindows[id];
          if (!state.open) return null;

          return (
            <DesktopWindow
              key={`folder-${id}`}
              title={folder.label}
              width={folderSizes[id].width}
              height={folderSizes[id].height}
              minWidth={folder.minWidth}
              minHeight={folder.minHeight}
              x={folderWindowPositions[id].x}
              y={folderWindowPositions[id].y}
              zIndex={state.zIndex}
              minimized={state.minimized}
              contentDraggable
              onClose={() => closeFolder(id)}
              onMinimize={() => minimizeFolder(id)}
              onFocus={() => bringFolderToFront(id)}
              onPositionChange={(x, y) =>
                setFolderWindowPositions((prev) => ({
                  ...prev,
                  [id]: { x, y },
                }))
              }
              onSizeChange={(width, height) =>
                setFolderSizes((prev) => ({
                  ...prev,
                  [id]: { width, height },
                }))
              }
            >
              <FolderWindowContents
                label={folder.label}
                description={folder.description}
                items={folder.items}
              />
            </DesktopWindow>
          );
        })}

        {resumeWindow.open ? (
          <DesktopWindow
            key="resume"
            title={ABOUT.connect.resume.label}
            width={resumeSize.width}
            height={resumeSize.height}
            minWidth={RESUME_WINDOW_DEFAULT.minWidth}
            minHeight={RESUME_WINDOW_DEFAULT.minHeight}
            x={resumePosition.x}
            y={resumePosition.y}
            zIndex={resumeWindow.zIndex}
            minimized={resumeWindow.minimized}
            onClose={closeResume}
            onMinimize={minimizeResume}
            onFocus={bringResumeToFront}
            onTitleDoubleClick={openResumeInTab}
            onPositionChange={(x, y) => setResumePosition({ x, y })}
            onSizeChange={(width, height) => setResumeSize({ width, height })}
          >
            <ResumeWindowContents />
          </DesktopWindow>
        ) : null}

        {aboutWindow.open ? (
          <DesktopWindow
            key="about"
            title="About me"
            width={aboutSize.width}
            height={aboutSize.height}
            minWidth={ABOUT_FILE_DEFAULT.minWidth}
            minHeight={ABOUT_FILE_DEFAULT.minHeight}
            x={aboutPosition.x}
            y={aboutPosition.y}
            zIndex={aboutWindow.zIndex}
            minimized={aboutWindow.minimized}
            contentDraggable
            onClose={closeAbout}
            onMinimize={minimizeAbout}
            onFocus={bringAboutToFront}
            onTitleDoubleClick={scrollToIntro}
            onPositionChange={(x, y) => setAboutPosition({ x, y })}
            onSizeChange={(width, height) => setAboutSize({ width, height })}
          >
            <AboutWindowContents showPhoto={hasSky} />
          </DesktopWindow>
        ) : null}

        {welcomeWindow.open && !welcomeWindow.minimized ? (
          <div ref={welcomeLayerRef} className="desktop-welcome-layer" role="presentation">
            <section
              ref={welcomeRef}
              className="desktop-window desktop-window--welcome desktop-window--welcome-chrome"
              aria-label={welcome?.title ?? "Welcome"}
              style={{
                width: WELCOME_WINDOW_DEFAULT.width,
                height: WELCOME_WINDOW_DEFAULT.height,
                translate: `${welcomeOffset.x}px ${welcomeOffset.y}px`,
              }}
              onPointerDown={startWelcomeDrag}
              onPointerMove={moveWelcome}
              onPointerUp={endWelcomeDrag}
              onPointerCancel={endWelcomeDrag}
            >
              <div className="desktop-window__controls desktop-window__controls--overlay">
                <button
                  type="button"
                  className="desktop-window__dot desktop-window__dot--close"
                  aria-label="Close"
                  onClick={closeWelcome}
                />
                <button
                  type="button"
                  className="desktop-window__dot desktop-window__dot--minimize"
                  aria-label="Minimize"
                  onClick={minimizeWelcome}
                />
              </div>
              <div className="desktop-window__content">
                <div className="welcome-window">
                  <p className="welcome-window__title">{welcome?.title ?? "Welcome!"}</p>
                  {Array.isArray(welcome?.body) ? (
                    <ul className="welcome-window__body welcome-window__list">
                      {welcome.body.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="welcome-window__body">{welcome?.body ?? "Click on apps to try them"}</p>
                  )}
                </div>
              </div>
            </section>
          </div>
        ) : null}
      </div>

      <p className="desktop-notice" role="status" data-shown={notice ? "" : undefined}>
        {notice}
      </p>

      <DesktopDock
        apps={dockApps}
        links={dockLinks}
        onLaunch={launchApp}
        above={
          hasSky ? (
            <ChirpetControls
              listening={chirpetState === "on"}
              asking={chirpetState === "asking"}
              onListen={() => void toggleChirpet()}
              lines={lines}
              onLines={() => setLines((on) => !on)}
              night={night}
              onNight={() => setNight((on) => !on)}
            />
          ) : null
        }
      />

      {showIterations ? <DesktopBottomChrome /> : null}

      {escapePayload ? <HorseEscapeOverlay payload={escapePayload} onDone={handleEscapeDone} /> : null}
    </div>
    </DesktopHoverTipProvider>
  );
}
