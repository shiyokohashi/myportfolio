"use client";

import {
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type Ref,
} from "react";

/** What public/apps/chirpet puts on its window; see scripts/chirpet-wallpaper/entry.ts. */
type ChirpetWindow = Window & {
  chirpet?: {
    run(on: boolean): void;
    aim(x: number, y: number): void;
    listen(): Promise<void>;
    stop(): void;
    night(on: boolean): void;
    lines(on: boolean): void;
  };
};

export type ChirpetHandle = {
  /** Opens the microphone; call it from a click. Rejects if it can't. */
  listen(): Promise<void>;
  stop(): void;
};

type ChirpetWallpaperProps = {
  ref?: Ref<ChirpetHandle>;
  /** The sky has been scrolled out of sight. */
  onHidden?: () => void;
  /** Dark sky, glowing birds. */
  night?: boolean;
  /** Draw the workings over the sky. */
  lines?: boolean;
};

/**
 * Chirpet's birds as a desktop background: three of them drifting in a quiet
 * sky, lit by a lamp that follows the mouse. They only fly while on screen.
 */
export function ChirpetWallpaper({ ref, onHidden, night = false, lines = false }: ChirpetWallpaperProps) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const visibleRef = useRef(true);
  const onHiddenRef = useRef(onHidden);
  const [wanted, setWanted] = useState(false);

  const birds = () =>
    (frameRef.current?.contentWindow as ChirpetWindow | null)?.chirpet;

  const nightRef = useRef(night);
  const linesRef = useRef(lines);

  useEffect(() => {
    onHiddenRef.current = onHidden;
  });

  useEffect(() => {
    nightRef.current = night;
    birds()?.night(night);
  }, [night]);

  useEffect(() => {
    linesRef.current = lines;
    birds()?.lines(lines);
  }, [lines]);

  // The birds start as soon as the page has drawn once, without waiting for the
  // rest of its pictures; the plain blue sky stands in until they arrive.
  useEffect(() => {
    const frame = requestAnimationFrame(() => setWanted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    if (!wanted || !frame) return;

    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting;
      if (visible === visibleRef.current) return;
      visibleRef.current = visible;
      birds()?.run(visible);
      if (!visible) onHiddenRef.current?.();
    });
    observer.observe(frame);

    const onPointerMove = (event: PointerEvent) => {
      if (!visibleRef.current) return;
      const rect = frame.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      if (x >= 0 && x <= 1 && y >= 0 && y <= 1) birds()?.aim(x, y);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [wanted]);

  useImperativeHandle(ref, () => ({
    async listen() {
      const chirpet = birds();
      if (!chirpet) throw new Error("loading");
      await chirpet.listen();
    },
    stop() {
      birds()?.stop();
    },
  }));

  return (
    <div className="desktop-sky" aria-hidden>
      {wanted ? (
        <iframe
          ref={frameRef}
          title="Chirpet"
          src="/apps/chirpet/index.html"
          tabIndex={-1}
          allow="microphone"
          onLoad={() => {
            birds()?.run(visibleRef.current);
            if (nightRef.current) birds()?.night(true);
            if (linesRef.current) birds()?.lines(true);
          }}
        />
      ) : null}
    </div>
  );
}
