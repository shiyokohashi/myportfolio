/**
 * Scroll position for the homepage, where the gallery sits above the desktop.
 *
 * The gallery starts as `display: none`, so the page always begins at the
 * desktop. "Attaching" shows it and moves the scroll position down by the same
 * amount in one step, so nothing on screen moves.
 *
 * Positions below the desktop are saved as a distance from it, per history
 * entry. The browser's own saved position would be wrong, since it includes the
 * gallery. Positions in the gallery aren't saved: a fresh load opens the desktop.
 */
export const HOME_MAIN_ID = "home-main";
export const HOME_GALLERY_ID = "home-gallery";

const STORAGE_PREFIX = "home-scroll:";

type WithNavigation = Window & { navigation?: { currentEntry?: { key: string } | null } };

/** Storage key for this history entry; null where the Navigation API is missing. */
export function homeScrollKey(): string | null {
  const key = (window as WithNavigation).navigation?.currentEntry?.key;
  return key ? STORAGE_PREFIX + key : null;
}

export function saveHomeScroll(key: string | null, offset: number) {
  if (!key) return;
  try {
    if (offset > 0) sessionStorage.setItem(key, String(Math.round(offset)));
    else sessionStorage.removeItem(key);
  } catch {
    // Storage can be blocked; the page then simply opens on the desktop.
  }
}

export function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
}

function readHomeScroll(): number {
  const key = homeScrollKey();
  if (!key) return 0;
  try {
    return Number(sessionStorage.getItem(key)) || 0;
  } catch {
    return 0;
  }
}

/** The section the URL's hash points to, if it's in the desktop or below. */
function hashTarget(main: HTMLElement): HTMLElement | null {
  try {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    return target && main.contains(target) ? target : null;
  } catch {
    return null;
  }
}

/**
 * The notebook gets its full height only after hydration, so a linked section
 * or saved position can be out of reach at first. Finish going there once the
 * page is tall enough, unless the visitor has started using the page.
 */
export function finishHomeRestore(main: HTMLElement): () => void {
  const linked = hashTarget(main);
  const offset = linked ? 0 : readHomeScroll();
  if (!linked && !offset) return () => {};

  const targetY = () => {
    if (!linked) return main.getBoundingClientRect().top + window.scrollY + offset;
    const margin = Number.parseFloat(getComputedStyle(linked).scrollMarginTop) || 0;
    return linked.getBoundingClientRect().top + window.scrollY - margin;
  };

  const events = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
  const stop = () => {
    observer.disconnect();
    window.clearTimeout(timer);
    for (const name of events) window.removeEventListener(name, stop);
  };
  const observer = new ResizeObserver(() => {
    const target = targetY();
    const maxY = document.documentElement.scrollHeight - window.innerHeight;
    const top = Math.min(target, maxY);
    if (Math.abs(window.scrollY - top) > 1) window.scrollTo({ top, behavior: "instant" });
    if (target <= maxY + 1) stop();
  });
  const timer = window.setTimeout(stop, 3000);
  for (const name of events) window.addEventListener(name, stop, { passive: true });
  observer.observe(main);
  return stop;
}

/**
 * Go to the linked section, the saved position, or the desktop.
 *
 * Self-contained (no imports or outer variables) because it is also
 * stringified into the inline script that runs before hydration.
 */
export function placeHomeScroll(mainId: string, storagePrefix: string) {
  const main = document.getElementById(mainId);
  if (!main) return;

  history.scrollRestoration = "manual";

  let target: HTMLElement | null = null;
  try {
    target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  } catch {
    // Malformed hash.
  }
  if (target && main.contains(target)) {
    target.scrollIntoView({ behavior: "instant", block: "start" });
    return;
  }

  let offset = 0;
  try {
    const key = (window as Window & { navigation?: { currentEntry?: { key: string } | null } })
      .navigation?.currentEntry?.key;
    if (key) offset = Number(sessionStorage.getItem(storagePrefix + key)) || 0;
  } catch {
    // Storage can be blocked.
  }
  const top = main.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: top + offset, behavior: "instant" });
}

/** Show the gallery above the desktop without moving what's on screen. Also stringified. */
export function attachHomeGallery(mainId: string, galleryId: string) {
  const main = document.getElementById(mainId);
  const gallery = document.getElementById(galleryId);
  if (!main || !gallery || gallery.hasAttribute("data-attached")) return;

  const before = main.getBoundingClientRect().top;
  gallery.setAttribute("data-attached", "");
  // Absolute, not scrollBy: the browser may already have snapped somewhere else.
  const top = main.getBoundingClientRect().top + window.scrollY - before;
  window.scrollTo({ top, behavior: "instant" });
}

export function placeHome() {
  placeHomeScroll(HOME_MAIN_ID, STORAGE_PREFIX);
}

export function attachGallery() {
  attachHomeGallery(HOME_MAIN_ID, HOME_GALLERY_ID);
}

/** Inline script for full page loads: attach, then place, before first paint. */
export function homeScrollScript(): string {
  const main = JSON.stringify(HOME_MAIN_ID);
  return (
    `(${attachHomeGallery.toString()})(${main},${JSON.stringify(HOME_GALLERY_ID)});` +
    `(${placeHomeScroll.toString()})(${main},${JSON.stringify(STORAGE_PREFIX)});`
  );
}
