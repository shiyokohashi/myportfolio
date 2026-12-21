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
const LIGHT_STRENGTH = 0.1;
/** The photos where I face furthest left and furthest right (frame 16 faces you). */
const FACING_LEFT = [11, 12, 13];
const FACING_RIGHT = [2, 3, 4];
/** Where the hole sits in the straight-on photo, as a share of the picture. */
const HOLE = { left: "31.3%", top: "27.4%", width: "39.4%", height: "53.3%" };
/** How far to drag, mouse or finger, for one step of the turn. */
const PX_PER_FRAME = 22;

/**
 * My head, turning to follow the mouse. A click holds it on the piece it's on, so the
 * words and link beside it stay put; another click lets it go. Dragging (mouse or finger)
 * and the arrow keys turn it to a piece and hold it there.
 */
export function HeadRotation({
  className,
  projections = [],
  glows = [],
  left,
  right,
  leftNotes = [],
  rightNotes = [],
  face = [],
  past,
  future,
  openAt,
  leftClassName,
  rightClassName,
}: {
  className?: string;
  projections?: string[];
  /** Always shown either side of the head (positioned by the page, from leftClassName / rightClassName). */
  left?: ReactNode;
  right?: ReactNode;
  /** Shown under `left` / `right` while that projection is on me, fading with it. */
  leftNotes?: ReactNode[];
  rightNotes?: ReactNode[];
  /** Words in the hole of my face when it's straight on, one entry per line or paragraph. */
  face?: Words[];
  /** Beside my head on the left while I face furthest left, in place of the project notes. */
  past?: ReactNode;
  /** Beside my head on the right while I face furthest right, in place of the project notes. */
  future?: ReactNode;
  /** If set, the page opens turned this many photos from facing front (right is positive),
   *  held there until my head is clicked. */
  openAt?: number;
  leftClassName?: string;
  rightClassName?: string;
  /** For each projection, how strongly its colour carries onto my dark hair; 0.5 if not given. */
  glows?: number[];
}) {
  const n = FRAMES.length;
  const open = START + (openAt ?? 0);
  const [angle, setAngle] = useState(open);
  const angleRef = useRef(open);
  /** Where it's heading; it eases toward this, never wrapped. */
  const target = useRef(open);
  const drag = useRef<number | null>(null);
  /** Where a press started, to tell a click from a drag. */
  const press = useRef<{ x: number; y: number } | null>(null);
  /** Held: it stops following the mouse until it's clicked again. */
  const [held, setHeld] = useState(openAt !== undefined);
  const heldRef = useRef(openAt !== undefined);
  /** Set when it's let go, so the next look at the mouse picks up from where the head is. */
  const resync = useRef<(() => void) | null>(null);
  const slider = useRef<HTMLDivElement>(null);
  const light = useRef<HTMLVideoElement>(null);
  const pieces = projections.length;
  /** Hold it on the piece it's on (true), or let it go back to following the mouse (false). */
  const hold = (on: boolean) => {
    heldRef.current = on;
    setHeld(on);
    if (on) target.current = settle(target.current);
    else resync.current?.();
  };
  /** The middle of the piece nearest an angle, so a piece let go of shows whole, not mid-fade. */
  const settle = (a: number) =>
    pieces
      ? START + (Math.round(((a - START) * pieces) / n) * n) / pieces
      : Math.round(a);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // The light only moves for people who haven't asked for less motion; otherwise it rests on its first frame.
    if (!still) light.current?.play().catch(() => {});

    // Follows the mouse: across the page is once all the way round, with the middle facing you.
    // Whole turns are added so taking over never spins it far.
    let offset: number | null = null;
    let mouseX: number | null = null;
    const raw = (x: number) => START + (x / window.innerWidth - 0.5) * n;
    const follow = () => {
      if (mouseX === null) return;
      if (offset === null)
        offset = Math.round((angleRef.current - raw(mouseX)) / n) * n;
      target.current = raw(mouseX) + offset;
    };
    resync.current = () => {
      offset = null;
      follow();
    };
    // Where the mouse last paused. Heading for the words and links beside the head sweeps
    // across other pieces on the way, so reaching them goes back to this one and stays.
    const settleHere = (a: number) =>
      pieces
        ? START + (Math.round(((a - START) * pieces) / n) * n) / pieces
        : Math.round(a);
    let rest: number | null = null;
    let pause = 0;
    let onWords = false;
    const onMouse = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mouseX = event.clientX;
      if (heldRef.current || drag.current !== null) return;
      const over = (event.target as Element | null)?.closest?.(
        "a, button, [data-hold]",
      );
      if (over) {
        if (!onWords) {
          onWords = true;
          clearTimeout(pause);
          target.current = rest ?? settleHere(target.current);
        }
        return;
      }
      if (onWords) {
        onWords = false;
        offset = null;
      }
      follow();
      clearTimeout(pause);
      pause = window.setTimeout(() => {
        rest = settleHere(target.current);
      }, 180);
    };
    window.addEventListener("pointermove", onMouse);
    // A click anywhere off my head holds it too; only a click on it lets it go again.
    const onPress = (event: PointerEvent) => {
      if (heldRef.current || slider.current?.contains(event.target as Node))
        return;
      clearTimeout(pause);
      heldRef.current = true;
      setHeld(true);
      target.current =
        onWords && rest !== null ? rest : settleHere(target.current);
    };
    document.addEventListener("pointerdown", onPress);

    let raf = 0;
    let prev = 0;
    const tick = (now: number) => {
      const dt = prev ? Math.min(0.05, (now - prev) / 1000) : 0;
      prev = now;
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
      document.removeEventListener("pointerdown", onPress);
      resync.current = null;
    };
  }, [n, pieces]);

  const frame = ((Math.round(angle) % n) + n) % n;
  const showPast = !!past && FACING_LEFT.includes(frame);
  const showFuture = !!future && FACING_RIGHT.includes(frame);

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
        ref={slider}
        role="slider"
        tabIndex={0}
        aria-label="My head, turning with the mouse. Click or press Enter to hold it still, and again to let it go; drag or use the arrow keys to turn it."
        aria-valuemin={0}
        aria-valuemax={n - 1}
        aria-valuenow={frame}
        onPointerDown={(event) => {
          if (event.button !== 0 || (event.target as Element).closest("button"))
            return;
          press.current = { x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = event.clientX;
        }}
        onPointerMove={(event) => {
          if (drag.current === null) return;
          const start = press.current;
          // Dragging is choosing: it holds wherever it's let go.
          if (
            start &&
            !heldRef.current &&
            Math.abs(event.clientX - start.x) > 8
          )
            hold(true);
          target.current += (event.clientX - drag.current) / PX_PER_FRAME;
          drag.current = event.clientX;
        }}
        onPointerUp={() => {
          if (drag.current !== null) target.current = settle(target.current);
          drag.current = null;
        }}
        onPointerCancel={() => {
          if (drag.current !== null) target.current = settle(target.current);
          drag.current = null;
        }}
        onClick={(event) => {
          if ((event.target as Element).closest("button")) return;
          const start = press.current;
          press.current = null;
          if (
            start &&
            Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8
          )
            return;
          // A click holds it still, so the words and link beside it stay put; another lets it go.
          hold(!heldRef.current);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            hold(!heldRef.current);
            return;
          }
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          hold(true);
          target.current = settle(
            target.current +
              ((event.key === "ArrowRight" ? 1 : -1) * n) / Math.max(1, pieces),
          );
        }}
        className={cn(
          "relative isolate aspect-[748/755] touch-pan-y select-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 sm:-translate-y-[4%]",
          held ? "cursor-default" : "cursor-grab active:cursor-grabbing",
          className,
        )}
      >
        {/* The head itself. */}
        <div className="absolute inset-0 isolate">
          {/* Straight on, words fill the hole in my face, and give way around the mouse. */}
          <Hole hidden={frame !== START}>
            {face.length ? <WarpText blocks={face} /> : null}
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
        <p
          aria-live="polite"
          className={cn(
            "pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 text-xs whitespace-nowrap text-zinc-500 transition-opacity",
            held ? "opacity-100" : "opacity-0",
          )}
        >
          {held ? "Click to let go" : ""}
        </p>
      </div>
      <Side
        className={leftClassName}
        head={left}
        notes={leftNotes}
        aside={past}
        asideOn={showPast}
        quiet={showPast || showFuture}
        piece={piece}
        nextPiece={nextPiece}
        fade={fade}
      />
      <Side
        className={rightClassName}
        head={right}
        notes={rightNotes}
        aside={future}
        asideOn={showFuture}
        quiet={showPast || showFuture}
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
  aside,
  asideOn = false,
  quiet = false,
}: {
  className?: string;
  head?: ReactNode;
  notes: ReactNode[];
  /** Shown instead of the notes while asideOn. */
  aside?: ReactNode;
  asideOn?: boolean;
  /** Hide the notes (a side is showing its aside). */
  quiet?: boolean;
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
      <div className="relative flex w-full flex-col [align-items:inherit]">
        {/* Past or Future, above my name: it shows while I face that way. On a phone it takes
            its own space only while it's showing. */}
        {aside ? (
          <div
            aria-hidden={!asideOn}
            className={cn(
              "transition-opacity duration-300 sm:absolute sm:bottom-full sm:mb-[clamp(2.5rem,5vw,5.5rem)] sm:w-full",
              asideOn
                ? "mb-4 opacity-100"
                : "pointer-events-none invisible opacity-0 max-sm:hidden",
            )}
          >
            {aside}
          </div>
        ) : null}
        {head}
      </div>
      {/* All the notes share one spot, so the column keeps its place as they fade from one to the next. */}
      <div className="mt-4 grid w-full sm:mt-8">
        {notes.map((note, i) => {
          const opacity = quiet
            ? 0
            : i === piece
              ? 1 - fade
              : i === nextPiece
                ? fade
                : 0;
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
          hidden && "invisible",
        )}
        style={HOLE}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * A run of words in my face, with its own styling (a label, a paragraph, a list line). With an
 * `href` it's a link, opened in a new tab; its words hold still so it can be clicked.
 */
export type Words = { text: string; className?: string; href?: string };

/** The oval the words keep inside, as a share of the hole (a little in from its edge). */
const OVAL = { rx: 46, ry: 47 };
/** The space either side of the oval, as float shapes the lines wrap around. */
const SIDE = (() => {
  const left: string[] = ["0% 0%"];
  const right: string[] = ["100% 0%"];
  for (let y = 0; y <= 100; y += 4) {
    const half =
      OVAL.rx * Math.sqrt(Math.max(0, 1 - ((y - 50) / OVAL.ry) ** 2));
    // Each float is half the hole wide, so its own x runs at twice the hole's.
    left.push(`${((50 - half) * 2).toFixed(1)}% ${y}%`);
    right.push(`${(half * 2).toFixed(1)}% ${y}%`);
  }
  left.push("0% 100%");
  right.push("100% 100%");
  return {
    left: `polygon(${left.join(",")})`,
    right: `polygon(${right.join(",")})`,
  };
})();

/**
 * Words that fill the oval of my face, sized to fit it, and slide away from the mouse:
 * each word near the pointer is pushed out of its way, and eases back once it's gone.
 */
function WarpText({ blocks }: { blocks: Words[] }) {
  const box = useRef<HTMLDivElement>(null);
  const key = blocks.map((b) => b.text).join("\n");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const letters = [...el.querySelectorAll<HTMLSpanElement>("[data-l]")]; // whole words
    const now = letters.map(() => ({ x: 0, y: 0 }));
    let home: { x: number; y: number }[] = [];
    const pad = el.querySelector<HTMLDivElement>("[data-pad]");
    const fits = () => el.scrollHeight <= el.clientHeight + 1;
    // The largest size at which every word fits inside the oval, then pushed down
    // so the words sit in the middle of it.
    const fit = () => {
      const height = el.clientHeight;
      if (!height || !pad) return;
      pad.style.height = "0px";
      let lo = 4;
      let hi = 80;
      for (let i = 0; i < 12; i++) {
        const mid = (lo + hi) / 2;
        el.style.fontSize = `${mid}px`;
        if (fits()) lo = mid;
        else hi = mid;
      }
      // Moving the words down changes where the oval lets each line run, so settle it in a few
      // tries: centre the words, and if they no longer fit, or can't sit centred, go a little smaller.
      const gapBelow = () => {
        const last = el.querySelector("p:last-of-type");
        return last
          ? el.getBoundingClientRect().bottom -
              last.getBoundingClientRect().bottom
          : 0;
      };
      // A little under the largest that fits, so the words have room to breathe.
      let size = lo * 0.82;
      for (let attempt = 0; attempt < 16; attempt++) {
        el.style.fontSize = `${size}px`;
        let above = 0;
        pad.style.height = "0px";
        for (let i = 0; i < 5; i++) {
          above = Math.max(0, (above + gapBelow()) / 2);
          pad.style.height = `${above}px`;
        }
        if (fits() && Math.abs(gapBelow() - above) < 4) return;
        size *= 0.98;
      }
      pad.style.height = "0px";
      el.style.fontSize = `${lo * 0.82}px`;
    };
    // Each letter's resting middle, measured inside the box, without its current push.
    const measure = () => {
      const r = el.getBoundingClientRect();
      home = letters.map((l, i) => {
        const b = l.getBoundingClientRect();
        return {
          x: b.left - r.left + b.width / 2 - now[i].x,
          y: b.top - r.top + b.height / 2 - now[i].y,
        };
      });
    };
    const layout = () => {
      fit();
      measure();
    };
    layout();
    const resize = new ResizeObserver(layout);
    resize.observe(el);
    // Webfonts arriving change the sizes.
    document.fonts?.ready.then(layout).catch(() => {});
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => resize.disconnect();
    }

    let mouse: { x: number; y: number } | null = null;
    const onMove = (event: PointerEvent) => {
      mouse = { x: event.clientX, y: event.clientY };
    };
    const onLeave = () => {
      mouse = null;
    };
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    let raf = 0;
    const tick = () => {
      const r = el.getBoundingClientRect();
      const reach = Math.max(40, r.width * 0.22);
      for (let i = 0; i < letters.length; i++) {
        let tx = 0;
        let ty = 0;
        if (mouse && home[i]) {
          const dx = r.left + home[i].x - mouse.x;
          const dy = r.top + home[i].y - mouse.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < reach) {
            const push = (1 - d / reach) ** 2 * reach * 0.6;
            tx = (dx / d) * push;
            ty = (dy / d) * push;
          }
        }
        const p = now[i];
        p.x += (tx - p.x) * 0.18;
        p.y += (ty - p.y) * 0.18;
        letters[i].style.transform =
          Math.abs(p.x) + Math.abs(p.y) < 0.05
            ? ""
            : `translate(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [key]);

  return (
    <div
      ref={box}
      className="absolute inset-0 overflow-hidden text-center font-display leading-[1.15] text-zinc-900 select-none"
    >
      {/* The lines wrap between these two, so the words take the oval's shape. */}
      <div
        aria-hidden
        className="float-left h-full w-1/2"
        style={{ shapeOutside: SIDE.left }}
      />
      <div
        aria-hidden
        className="float-right h-full w-1/2"
        style={{ shapeOutside: SIDE.right }}
      />
      <div data-pad aria-hidden />
      {blocks.map((block, b) =>
        block.href ? (
          <p key={b} className={block.className}>
            <a
              href={block.href}
              target="_blank"
              rel="noopener noreferrer"
              // Opening the link shouldn't also hold or let go of my head.
              onClick={(event) => event.stopPropagation()}
              onPointerDown={(event) => event.stopPropagation()}
              className="pointer-events-auto underline decoration-zinc-400 underline-offset-[0.2em] transition-colors hover:decoration-zinc-900"
            >
              {block.text}
            </a>
          </p>
        ) : (
          <p key={b} className={block.className}>
            {block.text.split(" ").map((word, w) => (
              <span key={w}>
                <span
                  data-l
                  className="inline-block whitespace-nowrap will-change-transform"
                >
                  {word}
                </span>{" "}
              </span>
            ))}
          </p>
        ),
      )}
    </div>
  );
}
