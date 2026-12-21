"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * My head, all the way round in 17 steps. The last is the cutout: straight on,
 * with the face left open (for words, later), between the two three-quarter views.
 */
const FRAMES = Array.from(
  { length: 17 },
  (_, i) => `/images/rotation/${String(i).padStart(2, "0")}.webp`,
);
/** Start on the cutout. */
const START = 16;
/** How much of my own light and shade shows through the projections: 0 is none, 1 is all of it. */
const FEATURES = 0.6;
/**
 * A sunset on a hill, filmed by me, laid super faintly over my head (forward, then back). Its darks are crushed
 * away, so only the sun and the brightest light come through, unblurred.
 */
const LIGHT = "/videos/head-light.mp4";
/** How strongly that light shows: super faint. */
const LIGHT_STRENGTH = 0.2;
/** What opens in the face when it's straight on, and in a new tab when clicked. */
const FACE_PREVIEW = "https://methis.shiyoohashi.com/portfolio?theme=light";
const FACE_LINK = "https://methis.shiyoohashi.com/portfolio";
/** Where the hole sits in the straight-on photo, as a share of the picture. */
const HOLE = { left: "31.3%", top: "27.4%", width: "39.4%", height: "53.3%" };
/** On a phone: how far to drag for one step. */
const PX_PER_FRAME = 22;

/**
 * My head, turning to follow the mouse: across the head is once all the way
 * round, with the middle facing you; off to the sides it holds still. On a phone, drag sideways; the arrow keys
 * step it. It turns slowly by itself until someone moves.
 */
export function HeadRotation({
  className,
  projections = [],
  glows = [],
  left,
  right,
  leftNotes = [],
  rightNotes = [],
  leftClassName,
  rightClassName,
  links = [],
}: {
  className?: string;
  projections?: string[];
  /** Always shown either side of the head (positioned by the page, from leftClassName / rightClassName). */
  left?: ReactNode;
  right?: ReactNode;
  /** Shown under `left` / `right` while that projection is on me, fading with it. */
  leftNotes?: ReactNode[];
  rightNotes?: ReactNode[];
  leftClassName?: string;
  rightClassName?: string;
  /** For each projection, a page that opens in a new tab when my head is clicked while it's on me. */
  links?: (string | undefined)[];
  /** For each projection, how strongly its colour carries onto my dark hair; 0.5 if not given. */
  glows?: number[];
}) {
  const n = FRAMES.length;
  const [angle, setAngle] = useState(START);
  const angleRef = useRef(START);
  /** Where it's heading; it eases toward this, never wrapped. */
  const target = useRef(START);
  /** Whole turns added to the mouse's position, so taking over from the slow turn never spins it far. */
  const offset = useRef<number | null>(null);
  const touched = useRef(false);
  const drag = useRef<number | null>(null);
  /** Where a press started, to tell a click from a drag. */
  const press = useRef<{ x: number; y: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const light = useRef<HTMLVideoElement>(null);
  const pieces = projections.length;

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // The light only moves for people who haven't asked for less motion; otherwise it rests on its first frame.
    if (!still) light.current?.play().catch(() => {});
    /** The middle of the piece nearest an angle, so a held piece shows whole, not mid-fade. */
    const settle = (a: number) =>
      pieces
        ? START + (Math.round(((a - START) * pieces) / n) * n) / pieces
        : Math.round(a);
    // Where the mouse last paused over the head. Heading for the words and links
    // beside it sweeps across other pieces on the way, so leaving the head goes
    // back to this one and holds it until the mouse comes back.
    let rest: number | null = null;
    let pause = 0;
    let holding = false;
    const onMouse = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !box.current) return;
      // On a link (the face, a project's page) it stays exactly where it is, so the link stays put.
      if ((event.target as Element | null)?.closest?.("a, button")) {
        holding = true;
        clearTimeout(pause);
        return;
      }
      const { left, top, width, height } = box.current.getBoundingClientRect();
      const across = (event.clientX - left) / width;
      const down = (event.clientY - top) / height;
      const onWords = (event.target as Element | null)?.closest?.(
        "[data-hold]",
      );
      if (onWords || across < 0 || across > 1 || down < 0 || down > 1) {
        if (!holding && touched.current) {
          holding = true;
          clearTimeout(pause);
          target.current = rest ?? settle(target.current);
        }
        return;
      }
      touched.current = true;
      // Across the head is once all the way round, with its middle facing you.
      const raw = START + (across - 0.5) * n;
      if (offset.current === null || holding)
        offset.current = Math.round((angleRef.current - raw) / n) * n;
      holding = false;
      target.current = raw + offset.current;
      clearTimeout(pause);
      pause = window.setTimeout(() => {
        rest = settle(target.current);
      }, 180);
    };
    window.addEventListener("pointermove", onMouse);

    let raf = 0;
    let prev = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      if (!touched.current && !still) target.current += 0.9 * dt;
      const before = angleRef.current;
      const next = before + (target.current - before) * (1 - Math.exp(-dt * 9));
      if (Math.abs(next - before) > 0.0005) {
        angleRef.current = next;
        setAngle(next);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(pause);
      window.removeEventListener("pointermove", onMouse);
    };
  }, [n, pieces]);

  const frame = ((Math.round(angle) % n) + n) % n;

  // Each piece owns its own slice of the turn, starting with the first straight on;
  // it blends into the next only at the border between them.
  const m = projections.length;
  const turned = (((angle - START) % n) + n) % n;
  const slice = (turned / n) * m + 0.5;
  const piece = m ? Math.floor(slice) % m : 0;
  const nextPiece = m ? (piece + 1) % m : 0;
  const fade = Math.min(
    1,
    Math.max(0, (slice - Math.floor(slice) - 0.8) / 0.2),
  );
  /** The page for whatever's on me now, if it has one. */
  const link = fade < 0.5 ? links[piece] : links[nextPiece];
  const frameMask = `url(${FRAMES[frame]})`;
  const masked = {
    maskImage: frameMask,
    WebkitMaskImage: frameMask,
    maskSize: "contain",
    WebkitMaskSize: "contain",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "center",
    WebkitMaskPosition: "center",
  } as const;

  return (
    <>
      <div
        ref={box}
        role="slider"
        tabIndex={0}
        aria-label="My head, turning. Move the mouse across it, drag, or use the arrow keys to turn it; click or press Enter to open the project on it."
        aria-valuemin={0}
        aria-valuemax={n - 1}
        aria-valuenow={frame}
        onPointerDown={(event) => {
          press.current = { x: event.clientX, y: event.clientY };
          if (event.pointerType === "mouse") return;
          touched.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = event.clientX;
        }}
        onPointerMove={(event) => {
          if (drag.current === null) return;
          target.current += (event.clientX - drag.current) / PX_PER_FRAME;
          drag.current = event.clientX;
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onClick={(event) => {
          // The face's own link (Methis) handles itself.
          if ((event.target as Element).closest("a")) return;
          const start = press.current;
          press.current = null;
          if (
            start &&
            Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8
          )
            return;
          if (link) window.open(link, "_blank", "noopener,noreferrer");
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" && link) {
            event.preventDefault();
            window.open(link, "_blank", "noopener,noreferrer");
            return;
          }
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          touched.current = true;
          target.current =
            Math.round(target.current) + (event.key === "ArrowRight" ? 1 : -1);
        }}
        className={cn(
          "relative isolate aspect-[748/755] touch-pan-y select-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 sm:-translate-y-[4%]",
          link && "cursor-pointer",
          className,
        )}
      >
        {/* The head itself. */}
        <div className="absolute inset-0 isolate">
          {/* Straight on, Methis shows through the hole in my face, live, behind the photo. */}
          <Hole hidden={frame !== START}>
            <iframe
              src={FACE_PREVIEW}
              title="Methis, my board of ideas"
              loading="lazy"
              tabIndex={-1}
              className="pointer-events-none absolute top-0 left-0 h-[200%] w-[200%] origin-top-left scale-50 border-0 bg-white"
            />
          </Hole>
          {FRAMES.map((src, i) => (
            // All of them stay loaded and stacked; only the current one shows, so turning never waits on a download.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt=""
              draggable={false}
              fetchPriority={i === START ? "high" : "low"}
              className="pointer-events-none absolute inset-0 h-full w-full object-contain"
              style={{ visibility: i === frame ? "visible" : "hidden" }}
            />
          ))}
          {/*
          The projector: the piece stays still while my head turns through it, cut to
          whichever photo is showing. Multiplied in, it takes on every bit of shading;
          a second, lighter pass lets its colour carry onto my dark hair too.
        */}
          {projections.map((src, i) => {
            const opacity = i === piece ? 1 - fade : i === nextPiece ? fade : 0;
            if (opacity <= 0) return null;
            const art = {
              backgroundImage: `url(${src})`,
              filter: "saturate(1.35) contrast(1.05)",
              ...masked,
            };
            return (
              <div
                key={src}
                aria-hidden
                className="pointer-events-none absolute inset-0"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center mix-blend-multiply"
                  style={{ ...art, opacity: opacity * 0.85 }}
                />
                <div
                  className="absolute inset-0 bg-cover bg-center mix-blend-screen"
                  style={{ ...art, opacity: opacity * (glows[i] ?? 0.5) }}
                />
              </div>
            );
          })}
          {/*
          My own light and shade laid back over the top: the work keeps its colour, but my
          eyes, nose, mouth, ears and every strand of hair come back through at full strength.
        */}
          {m ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={FRAMES[frame]}
              alt=""
              aria-hidden
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-contain mix-blend-luminosity"
              style={{ opacity: FEATURES }}
            />
          ) : null}
          {/* The sunset's light, cut to my head's outline, only ever brightening. */}
          <video
            ref={light}
            src={LIGHT}
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            tabIndex={-1}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-soft-light"
            style={{
              ...masked,
              opacity: LIGHT_STRENGTH,
              filter:
                "grayscale(1) brightness(0.6) contrast(5) sepia(0.45) saturate(1.6) hue-rotate(-10deg)",
            }}
          />
        </div>
        {/* Clicking the face opens Methis properly, in a new tab. */}
        <div className="absolute inset-0">
          <Hole hidden={frame !== START}>
            <a
              href={FACE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={frame === START ? 0 : -1}
              aria-label="Open Methis, my board of ideas, in a new tab"
              className="absolute inset-0 cursor-pointer rounded-[50%]"
            />
          </Hole>
        </div>
      </div>
      <Side
        className={leftClassName}
        head={left}
        notes={leftNotes}
        piece={piece}
        nextPiece={nextPiece}
        fade={fade}
      />
      <Side
        className={rightClassName}
        head={right}
        notes={rightNotes}
        piece={piece}
        nextPiece={nextPiece}
        fade={fade}
      />
    </>
  );
}

/** A column beside the head: something fixed on top, and under it the note for whichever piece is on me. */
function Side({
  className,
  head,
  notes,
  piece,
  nextPiece,
  fade,
}: {
  className?: string;
  head?: ReactNode;
  notes: ReactNode[];
  piece: number;
  nextPiece: number;
  fade: number;
}) {
  if (!head && !notes.length) return null;
  return (
    <div
      data-hold
      className={cn(
        "relative z-10 flex w-full flex-col sm:absolute sm:w-[calc((100vw-min(94vw,84svh,940px))/2-4vw-2rem)]",
        className,
      )}
    >
      {head}
      {/* All the notes share one spot, so the column keeps its place as they fade from one to the next. */}
      <div className="mt-4 grid w-full sm:mt-8">
        {notes.map((note, i) => {
          const opacity = i === piece ? 1 - fade : i === nextPiece ? fade : 0;
          if (!note) return null;
          // Every note stays in the grid (hidden when not showing), so the column is as tall as the
          // longest one and nothing around it shifts as the pieces change.
          return (
            <div
              key={i}
              aria-hidden={opacity <= 0}
              aria-live={i === piece ? "polite" : undefined}
              className={cn(
                "[grid-area:1/1]",
                opacity <= 0 && "invisible",
                opacity < 0.5 && "pointer-events-none",
              )}
              style={{ opacity }}
            >
              {note}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** The oval where my face would be, laid over the photo wherever it sits. */
function Hole({
  hidden,
  children,
}: {
  hidden: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="pointer-events-none absolute inset-y-0 left-1/2 aspect-[748/755] h-full max-w-full -translate-x-1/2">
      <div
        aria-hidden={hidden}
        className={cn(
          "absolute overflow-hidden rounded-[50%]",
          hidden ? "invisible" : "pointer-events-auto",
        )}
        style={HOLE}
      >
        {children}
      </div>
    </div>
  );
}
