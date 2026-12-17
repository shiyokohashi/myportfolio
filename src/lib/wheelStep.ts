import { scrollBehavior } from "@/lib/homeScroll";

/** A wheel gesture is over once this long passes without another event. */
const GESTURE_GAP_MS = 120;
/** The page has settled once this long passes without a scroll event. */
const REST_MS = 100;
/** Wheel travel that counts as meaning to move, rather than a brush of the trackpad. */
const MIN_TRAVEL_PX = 30;

/**
 * A notched mouse wheel moves the page less than half a screen per notch, so
 * scroll snapping alone puts it back where it was and slow scrolling never gets
 * anywhere. When a wheel gesture between the gallery and the desktop ends short,
 * this finishes the move. It never blocks native scrolling, so fast scrolls and
 * flicks are unchanged.
 *
 * `getHeight` returns the gallery's height: it starts at 0 and the desktop follows.
 * `getNext`, if given, is where the section under the desktop sits. Scrolling down
 * into it is free; one gesture up from it goes back to the desktop.
 */
export function addWheelStep(getHeight: () => number, getNext?: () => number | null) {
  let endTimer = 0;
  let restTimer = 0;
  // Where the page last settled, or is being sent. Browsers can scroll before
  // the wheel event arrives, so scrollY at that point is already too late.
  let restY = window.scrollY;
  let targetY: number | null = null;
  let gesture: {
    fromDesktop: boolean;
    fromNext: boolean;
    travel: number;
    notched: boolean;
    scrolled: boolean;
  } | null = null;

  const onScroll = () => {
    if (gesture) gesture.scrolled = true;
    window.clearTimeout(restTimer);
    restTimer = window.setTimeout(() => {
      // A snap-back still finishing in the browser can leave our move a few
      // pixels short.
      const missed = targetY === null || gesture ? 0 : Math.abs(window.scrollY - targetY);
      if (targetY !== null && missed > 0.5 && missed < getHeight() / 2) {
        window.scrollTo({ top: targetY, behavior: "instant" });
      }
      targetY = null;
      restY = window.scrollY;
    }, REST_MS);
  };

  const onEnd = () => {
    const ended = gesture;
    gesture = null;
    // If the page never scrolled, a window on the desktop took the wheel instead.
    if (!ended?.scrolled) return;

    const height = getHeight();
    if (!height) return;
    if (!ended.notched && Math.abs(ended.travel) < MIN_TRAVEL_PX) return;

    const up = ended.travel < 0;
    if (ended.travel === 0) return;

    // Up from the next thing: back to the desktop, unless the gesture already got there.
    if (ended.fromNext) {
      if (!up || window.scrollY <= height + 1) return;
      restY = height;
      targetY = height;
      window.scrollTo({ top: height, behavior: scrollBehavior() });
      return;
    }

    // Down from the desktop is free scrolling.
    if (ended.fromDesktop && !up) return;

    // Otherwise only up from the desktop or down from the gallery.
    if (up !== ended.fromDesktop) return;
    const top = up ? 0 : height;
    if (up ? window.scrollY <= 1 : window.scrollY >= height - 1) return;

    restY = top;
    targetY = top;
    window.scrollTo({ top, behavior: scrollBehavior() });
  };

  const onWheel = (event: WheelEvent) => {
    if (event.ctrlKey || event.defaultPrevented) return;
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    targetY = null;

    if (!gesture) {
      const height = getHeight();
      if (!height) return;
      // Between the desktop and the section under it, up goes back to the desktop.
      // Loose, since pictures loading in can shift the page a little.
      const next = getNext?.() ?? null;
      const fromNext = next !== null && restY > height + 1 && restY < next + window.innerHeight / 4;
      // Below that, scrolling is free.
      if (restY > height + 1 && !fromNext) return;
      gesture = { fromDesktop: !fromNext && restY > height / 2, fromNext, travel: 0, notched: false, scrolled: false };
    }

    // macOS reports a slow notch as only a few pixels, but wheelDelta (or line
    // mode in Firefox) still shows it came from a notched wheel.
    const wheelDelta = (event as WheelEvent & { wheelDeltaY?: number }).wheelDeltaY ?? 0;
    gesture.notched ||=
      event.deltaMode !== WheelEvent.DOM_DELTA_PIXEL ||
      (wheelDelta !== 0 && wheelDelta % 120 === 0);
    gesture.travel += event.deltaY;

    window.clearTimeout(endTimer);
    endTimer = window.setTimeout(onEnd, GESTURE_GAP_MS);
  };

  window.addEventListener("wheel", onWheel, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => {
    window.clearTimeout(endTimer);
    window.clearTimeout(restTimer);
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("scroll", onScroll);
  };
}
