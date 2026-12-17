"use client";

import { useEffect, useRef, useState } from "react";

import "./pet-playground.css";

/**
 * The Cursor Pet tabby, live on her case study. She roams on her own (walks,
 * rests, naps, now and then flies somewhere new), and can be dragged onto her
 * cloud to park there, or off it again; the cloud can be dragged too. The buttons play the agent events the
 * real app listens for. Sprites are the app's own strips of 142px frames.
 */
type SheetName =
  | "idle"
  | "happy"
  | "walkRight"
  | "walkLeft"
  | "runRight"
  | "runLeft"
  | "sleep"
  | "surprised"
  | "celebrate"
  | "prepareJump"
  | "flyUp"
  | "celebrateHover";

const SHEETS: Record<SheetName, { src: string; frames: number; fps: number; scale: number }> = {
  idle: { src: "/pet/cat/idle.png", frames: 6, fps: 3, scale: 1 },
  happy: { src: "/pet/cat/happy.png", frames: 6, fps: 5, scale: 1 },
  walkRight: { src: "/pet/cat/walk.png", frames: 6, fps: 9, scale: 1 },
  walkLeft: { src: "/pet/cat/walk_left.png", frames: 6, fps: 9, scale: 1 },
  runRight: { src: "/pet/cat/walk.png", frames: 6, fps: 18, scale: 1 },
  runLeft: { src: "/pet/cat/walk_left.png", frames: 6, fps: 18, scale: 1 },
  sleep: { src: "/pet/cat/sleep.png", frames: 6, fps: 2, scale: 0.78 },
  surprised: { src: "/pet/cat/surprised.png", frames: 6, fps: 4, scale: 1 },
  celebrate: { src: "/pet/cat/celebrate.png", frames: 6, fps: 7, scale: 1 },
  prepareJump: { src: "/pet/cat/prepare_jump.png", frames: 8, fps: 11, scale: 1.08 },
  flyUp: { src: "/pet/cat/fly_up.png", frames: 8, fps: 11, scale: 1.12 },
  celebrateHover: { src: "/pet/cat/celebrate_hover.png", frames: 8, fps: 8, scale: 1.18 },
};

/** Her paws sit this far up from the bottom of a 142px frame. */
const PAW_INSET = 8 / 142;
/** Walking speed, in px per second. */
const SPEED = 80;
/** Running speed, while an agent works. */
const RUN_SPEED = 210;
/** After this many rests in a row she curls up for a nap. */
const NAP_AFTER = 3;
/** How far down the cloud picture her paws rest when she's parked. */
const SEAT_DEPTH = 0.62;

type Mode = "roam" | "working" | "waiting" | "done";

type Flight = { start: number; duration: number; fromX: number; toX: number; fromY: number; toY: number; peak: number; park: boolean };

const EVENTS: { mode: Exclude<Mode, "roam">; label: string }[] = [
  { mode: "working", label: "Agent working" },
  { mode: "waiting", label: "Needs you" },
  { mode: "done", label: "Done" },
];

const BUBBLES: Partial<Record<Mode, string>> = { waiting: "run!", done: "done!" };

export function PetPlayground() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cloudRef = useRef<HTMLImageElement>(null);
  const actorRef = useRef<HTMLButtonElement>(null);
  const spriteRef = useRef<HTMLSpanElement>(null);
  const modeRef = useRef<Mode>("roam");
  const [mode, setModeState] = useState<Mode>("roam");
  const [parked, setParked] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [cloudDragging, setCloudDragging] = useState(false);
  const setModeRef = useRef<(next: Mode) => void>(() => {});

  useEffect(() => {
    const stage = stageRef.current;
    const cloud = cloudRef.current;
    const actor = actorRef.current;
    const sprite = spriteRef.current;
    if (!stage || !cloud || !actor || !sprite) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const size = () => actor.offsetWidth || 128;
    const floorY = () => stage.clientHeight - 10;
    const minX = 8;
    const maxX = () => Math.max(minX, stage.clientWidth - size() - 8);
    const seat = () => ({
      x: cloud.offsetLeft + cloud.offsetWidth / 2 - size() / 2,
      y: cloud.offsetTop + cloud.offsetHeight * SEAT_DEPTH,
    });

    // Position: x is her left edge, y is where her paws touch, both in stage px.
    let x = stage.clientWidth * 0.12;
    let y = floorY();
    let targetX = x;
    let sheet: SheetName = "idle";
    let frame = 0;
    let frameClock = 0;
    let last = performance.now();
    let restUntil = last + 1600;
    let rests = 0;
    let flights = 0;
    let flight: Flight | null = null;
    let isParked = false;
    let hover = false;
    let pokeUntil = 0;
    let modeUntil = 0;
    let fall: { v: number } | null = null;
    let drag: { id: number; offX: number; offY: number; startX: number; startY: number; moved: boolean } | null = null;
    let raf = 0;

    const setSheet = (name: SheetName) => {
      if (name === sheet) return;
      sheet = name;
      frame = 0;
      frameClock = 0;
      const s = SHEETS[name];
      sprite.style.backgroundImage = `url(${s.src})`;
      sprite.style.backgroundSize = `${s.frames * 100}% 100%`;
      sprite.style.transform = s.scale === 1 ? "" : `scale(${s.scale})`;
    };

    const paint = () => {
      const s = SHEETS[sheet];
      sprite.style.backgroundPosition = `${(frame / (s.frames - 1)) * 100}% 0`;
      const top = y - size() * (1 - PAW_INSET);
      actor.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(top)}px, 0)`;
    };

    const setMode = (next: Mode) => {
      modeRef.current = next;
      setModeState(next);
      modeUntil = next === "done" ? performance.now() + 2600 : 0;
      if (next !== "roam") flight = null;
      if (next === "working" || next === "waiting") {
        // Work to do: she leaves her cloud.
        if (isParked) park(false);
        if (next === "working" && y < floorY() - 4) fall = { v: 0 };
        targetX = x;
        restUntil = 0;
      } else if (!isParked && !drag && (flight ? !flight.park : y < floorY() - 4)) {
        // Back to normal: she stops flying and drops to the ground.
        flight = null;
        fall = { v: 0 };
      }
    };
    setModeRef.current = setMode;

    const park = (on: boolean) => {
      isParked = on;
      setParked(on);
    };

    /** Fly from where she is to (toX, toY), arcing up by `peak`. */
    const flyTo = (toX: number, toY: number, now: number, parkAtEnd: boolean) => {
      const dist = Math.hypot(toX - x, toY - y);
      flight = {
        start: now,
        duration: 1100 + Math.min(1200, dist * 2.2),
        fromX: x,
        toX,
        fromY: y,
        toY,
        peak: Math.min(stage.clientHeight * 0.35, 90 + dist * 0.25),
        park: parkAtEnd,
      };
      if (isParked && !parkAtEnd) park(false);
    };

    // ---- dragging ----
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      e.preventDefault();
      const rect = stage.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      drag = { id: e.pointerId, offX: px - x, offY: py - y, startX: px, startY: py, moved: false };
      actor.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const rect = stage.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      if (!drag.moved && Math.hypot(px - drag.startX, py - drag.startY) < 4) return;
      if (!drag.moved) {
        drag.moved = true;
        flight = null;
        fall = null;
        if (isParked) park(false);
        setDragging(true);
      }
      x = Math.min(maxX(), Math.max(minX, px - drag.offX));
      y = Math.min(floorY(), Math.max(size() * 0.8, py - drag.offY));
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const moved = drag.moved;
      drag = null;
      setDragging(false);
      const now = performance.now();
      if (!moved) {
        // A click: a happy wiggle.
        pokeUntil = now + 1400;
        return;
      }
      // Dropped over the cloud: she settles onto it.
      const c = cloud.getBoundingClientRect();
      const s = stage.getBoundingClientRect();
      const cx = x + size() / 2 + s.left;
      const cy = y - size() * 0.35 + s.top;
      const pad = 24;
      if (cx > c.left - pad && cx < c.right + pad && cy > c.top - pad && cy < c.bottom + pad) {
        const to = seat();
        flyTo(to.x, to.y, now, true);
        flight!.duration = 450;
        flight!.peak = 12;
      } else {
        fall = { v: 0 };
      }
    };
    const onEnter = () => (hover = true);
    const onLeave = () => (hover = false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      // Keyboard: hop onto the cloud, or back down.
      const now = performance.now();
      if (isParked) flyTo(stage.clientWidth * 0.2, floorY(), now, false);
      else {
        const to = seat();
        flyTo(to.x, to.y, now, true);
      }
    };

    // ---- dragging the cloud (she rides along if she's on it) ----
    let cloudDrag: { id: number; offX: number; offY: number } | null = null;
    const placeCloud = (left: number, top: number) => {
      const maxLeft = stage.clientWidth - cloud.offsetWidth;
      const maxTop = stage.clientHeight - cloud.offsetHeight - 50;
      cloud.style.left = `${Math.round(Math.min(Math.max(0, maxLeft), Math.max(0, left)))}px`;
      cloud.style.top = `${Math.round(Math.min(Math.max(0, maxTop), Math.max(0, top)))}px`;
      cloud.style.right = "auto";
    };
    const onCloudDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      e.preventDefault();
      const rect = stage.getBoundingClientRect();
      cloudDrag = { id: e.pointerId, offX: e.clientX - rect.left - cloud.offsetLeft, offY: e.clientY - rect.top - cloud.offsetTop };
      cloud.setPointerCapture(e.pointerId);
      setCloudDragging(true);
    };
    const onCloudMove = (e: PointerEvent) => {
      if (!cloudDrag || e.pointerId !== cloudDrag.id) return;
      const rect = stage.getBoundingClientRect();
      placeCloud(e.clientX - rect.left - cloudDrag.offX, e.clientY - rect.top - cloudDrag.offY);
    };
    const onCloudUp = (e: PointerEvent) => {
      if (!cloudDrag || e.pointerId !== cloudDrag.id) return;
      cloudDrag = null;
      setCloudDragging(false);
    };
    cloud.addEventListener("pointerdown", onCloudDown);
    cloud.addEventListener("pointermove", onCloudMove);
    cloud.addEventListener("pointerup", onCloudUp);
    cloud.addEventListener("pointercancel", onCloudUp);

    actor.addEventListener("pointerdown", onDown);
    actor.addEventListener("pointermove", onMove);
    actor.addEventListener("pointerup", onUp);
    actor.addEventListener("pointercancel", onUp);
    actor.addEventListener("pointerenter", onEnter);
    actor.addEventListener("pointerleave", onLeave);
    actor.addEventListener("keydown", onKey);

    // Keep her in bounds, and on her seat, when the stage changes size.
    const ro = new ResizeObserver(() => {
      if (cloud.style.right === "auto") placeCloud(cloud.offsetLeft, cloud.offsetTop);
      if (isParked && !flight) {
        const s = seat();
        x = s.x;
        y = s.y;
      } else if (!drag && !flight && !fall) {
        y = floorY();
      }
      x = Math.min(x, maxX());
      targetX = Math.min(targetX, maxX());
      paint();
    });
    ro.observe(stage);

    setSheet("happy");
    setSheet("idle");
    paint();

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const mode = modeRef.current;
      if (mode === "done" && modeUntil && now > modeUntil) setMode("roam");

      if (drag?.moved) {
        setSheet("flyUp");
      } else if (flight) {
        const t = Math.min(1, (now - flight.start) / flight.duration);
        const e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
        x = flight.fromX + (flight.toX - flight.fromX) * e;
        y = flight.fromY + (flight.toY - flight.fromY) * e - Math.sin(Math.PI * t) * flight.peak;
        const short = flight.duration < 600;
        setSheet(!short && t < 0.12 ? "prepareJump" : t < 0.85 || short ? "flyUp" : "celebrateHover");
        if (t >= 1) {
          if (flight.park) park(true);
          flight = null;
          pokeUntil = now + 1200;
          restUntil = now + 1500;
        }
      } else if (fall) {
        fall.v += 2600 * dt;
        y += fall.v * dt;
        setSheet("surprised");
        if (y >= floorY()) {
          y = floorY();
          fall = null;
          restUntil = now + 1200;
          rests = 0;
        }
      } else if (isParked) {
        const s = seat();
        x = s.x;
        y = s.y;
        if (mode === "waiting") setSheet("flyUp");
        else if (mode === "done") setSheet("celebrate");
        else if (mode === "working") setSheet("idle");
        else if (hover || now < pokeUntil) setSheet("happy");
        else setSheet(now - restUntil > 12000 ? "sleep" : "idle");
      } else if (mode === "waiting") {
        // Flies all over the stage until you come back.
        fall = null;
        const top = size() * 0.95 + 50;
        const low = Math.max(top, floorY() - 50);
        flyTo(minX + Math.random() * (maxX() - minX), top + Math.random() * (low - top), now, false);
        const f = flight as Flight | null;
        if (f) {
          const dist = Math.hypot(f.toX - f.fromX, f.toY - f.fromY);
          f.duration = 650 + Math.min(700, dist * 1.3);
          f.peak = 20 + Math.random() * 30;
          f.start = now - 0.12 * f.duration; // skip the crouch: she's already airborne
        }
      } else if (mode === "done") {
        y += (floorY() - y) * Math.min(1, dt * 10);
        setSheet("celebrate");
      } else {
        y += (floorY() - y) * Math.min(1, dt * 10);
        if (mode === "working" && now < restUntil) restUntil = now;
        if (mode === "roam" && (hover || now < pokeUntil) && Math.abs(targetX - x) < 2) {
          setSheet("happy");
        } else if (now < restUntil) {
          setSheet(rests >= NAP_AFTER ? "sleep" : "idle");
        } else if (Math.abs(targetX - x) < 2) {
          if (mode === "working") {
            // Laps: run to the far side, then back.
            const mid = (minX + maxX()) / 2;
            targetX = x < mid ? maxX() - Math.random() * 40 : minX + Math.random() * 40;
          } else if (!still && flights < rests && Math.random() < 0.35) {
            // Now and then, fly somewhere new instead of walking.
            flights = rests;
            flyTo(minX + Math.random() * (maxX() - minX), floorY(), now, false);
          } else {
            rests = rests >= NAP_AFTER ? 0 : rests + 1;
            flights = Math.min(flights, rests);
            restUntil = now + (rests >= NAP_AFTER ? 8000 : 1400 + Math.random() * 2600);
            targetX = minX + Math.random() * (maxX() - minX);
          }
        } else {
          const dir = Math.sign(targetX - x);
          const running = mode === "working";
          x += dir * Math.min(Math.abs(targetX - x), (running ? RUN_SPEED : SPEED) * dt);
          setSheet(running ? (dir > 0 ? "runRight" : "runLeft") : dir > 0 ? "walkRight" : "walkLeft");
        }
      }

      frameClock += dt;
      const step = 1 / SHEETS[sheet].fps;
      while (frameClock >= step) {
        frameClock -= step;
        frame = (frame + 1) % SHEETS[sheet].frames;
      }
      paint();
      raf = requestAnimationFrame(tick);
    };

    if (still) {
      // Reduced motion: she stays put, but can still be moved to and from the cloud.
      const stillTick = () => {
        if (flight) {
          x = flight.toX;
          y = flight.toY;
          if (flight.park) park(true);
          flight = null;
        }
        if (fall) {
          y = floorY();
          fall = null;
        }
        if (isParked && !drag?.moved) {
          const s = seat();
          x = s.x;
          y = s.y;
        }
        setSheet(drag?.moved ? "flyUp" : "idle");
        paint();
        raf = requestAnimationFrame(stillTick);
      };
      raf = requestAnimationFrame(stillTick);
    } else {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      cloud.removeEventListener("pointerdown", onCloudDown);
      cloud.removeEventListener("pointermove", onCloudMove);
      cloud.removeEventListener("pointerup", onCloudUp);
      cloud.removeEventListener("pointercancel", onCloudUp);
      actor.removeEventListener("pointerdown", onDown);
      actor.removeEventListener("pointermove", onMove);
      actor.removeEventListener("pointerup", onUp);
      actor.removeEventListener("pointercancel", onUp);
      actor.removeEventListener("pointerenter", onEnter);
      actor.removeEventListener("pointerleave", onLeave);
      actor.removeEventListener("keydown", onKey);
    };
  }, []);

  const bubble = BUBBLES[mode];

  return (
    <div className="pet-stage" ref={stageRef} data-dragging={dragging || undefined} data-cloud-dragging={cloudDragging || undefined}>
      <p className="pet-stage__hint">{parked ? "Drag her off the cloud" : "Drag her onto her cloud"}</p>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={cloudRef} src="/images/projects/cursor-pet/cloud.webp" alt="" className="pet-stage__cloud" draggable={false} />

      <button
        ref={actorRef}
        type="button"
        className="pet-stage__cat"
        aria-label={parked ? "Cursor Pet, on her cloud. Press to hop down." : "Cursor Pet. Drag her onto her cloud, or press to hop up."}
      >
        <span ref={spriteRef} className="pet-stage__sprite" aria-hidden />
        <span className="pet-stage__bubble" data-on={bubble ? "" : undefined} aria-hidden>
          {bubble}
        </span>
      </button>

      <div className="pet-stage__events" role="group" aria-label="Play an agent event">
        {EVENTS.map((event) => (
          <button
            key={event.mode}
            type="button"
            className="pet-stage__event"
            aria-pressed={mode === event.mode}
            onClick={() => setModeRef.current(mode === event.mode ? "roam" : event.mode)}
          >
            {event.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {mode === "working" ? "She's running: an agent is working." : mode === "waiting" ? "She's flying around: an agent needs you." : mode === "done" ? "She's celebrating: the agent finished." : ""}
      </p>
    </div>
  );
}
