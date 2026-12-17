"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { PAINTING_ALT } from "@/data/painting-alt";
import { PAINTING_NOTES, ROTATING_PAINTINGS } from "@/data/painting-labels";
import { scrollBehavior } from "@/lib/homeScroll";
import type { PortfolioWork } from "@/types/portfolio";

/** How many paintings past the one in view to have ready. */
export const PRELOAD_AHEAD = 2;

/** Sideways wheel travel that counts as meaning to move. */
const MIN_SWIPE_PX = 30;

type PaintingCarouselProps = {
  paintings: PortfolioWork[];
  /** How many images to load before the visitor moves along. */
  initialLoad: number;
};

/**
 * A museum wall label, set like the de Young's: artist, then title and year, then
 * medium, then the small print, all in the top half of the board.
 */
function WallLabel({ work }: { work: PortfolioWork }) {
  // Summaries read "2025 · 22×28 · Oil on canvas"; some leave out the size.
  const [year, ...rest] = work.summary.split(" · ");
  const medium = rest.at(-1);
  const size = rest.length > 1 ? rest[0] : null;
  const note = PAINTING_NOTES[work.slug];

  return (
    <div className="wall-label">
      <p className="wall-label__line">
        <span className="wall-label__title">{work.title},</span> {year}
      </p>
      <p className="wall-label__medium">{medium}</p>
      {size ? <p className="wall-label__small">{size}</p> : null}
      {note ? <p className="wall-label__small">{note}</p> : null}
    </div>
  );
}

/**
 * Paintings in a sideways row, one per screen. The arrow buttons, the left and
 * right keys, swiping and sideways trackpad scrolling all move along it.
 */
export function PaintingCarousel({
  paintings,
  initialLoad,
}: PaintingCarouselProps) {
  const listRef = useRef<HTMLOListElement>(null);
  // Where the row is heading, so quick clicks add up while it's still moving.
  const targetRef = useRef(0);
  const [current, setCurrent] = useState(0);
  const [furthest, setFurthest] = useState(0);
  // Width over height, known once each image loads.
  const [ratios, setRatios] = useState<Record<string, number>>({});
  // Quarter turns so far. Only ever counts up, so a painting always turns clockwise.
  const [turns, setTurns] = useState<Record<string, number>>({});

  const last = paintings.length - 1;
  const loaded = Math.max(
    initialLoad,
    furthest > 0 ? furthest + 1 + PRELOAD_AHEAD : 0,
  );

  const show = (index: number) => {
    targetRef.current = index;
    setCurrent(index);
    setFurthest((value) => Math.max(value, index));
  };

  const move = (step: number) => {
    const list = listRef.current;
    const next = Math.min(last, Math.max(0, targetRef.current + step));
    if (!list || next === targetRef.current) return;
    show(next);
    list.scrollTo({
      left: next * list.clientWidth,
      behavior: scrollBehavior(),
    });
  };

  // Follow swipes and trackpad scrolling, and keep the painting when resized.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let restTimer = 0;
    let wheelTimer = 0;
    let width = list.clientWidth;
    let swipe: { from: number; travel: number } | null = null;
    let stepped = false;

    const onScroll = () => {
      window.clearTimeout(restTimer);
      restTimer = window.setTimeout(() => {
        if (!list.clientWidth || list.clientWidth !== width) return;
        const index = Math.round(list.scrollLeft / width);
        const left = index * width;
        // A snap-back still finishing in the browser can leave our step short.
        if (stepped && Math.abs(list.scrollLeft - left) > 0.5) {
          list.scrollTo({ left, behavior: "instant" });
        }
        stepped = false;
        if (!swipe) show(index);
      }, 100);
    };

    // Scroll snapping undoes a sideways scroll shorter than half a screen, so
    // finish the move to the next painting instead.
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY))
        return;
      stepped = false;
      swipe ??= { from: targetRef.current, travel: 0 };
      swipe.travel += event.deltaX;
      window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => {
        const ended = swipe;
        swipe = null;
        if (!ended || !width) return;
        const index = Math.round(list.scrollLeft / width);
        const next = ended.from + Math.sign(ended.travel);
        const step =
          index === ended.from &&
          Math.abs(ended.travel) >= MIN_SWIPE_PX &&
          next >= 0 &&
          next < list.children.length;
        show(step ? next : index);
        if (step) {
          stepped = true;
          list.scrollTo({ left: next * width, behavior: scrollBehavior() });
        }
      }, 120);
    };

    const observer = new ResizeObserver(() => {
      if (!list.clientWidth || list.clientWidth === width) return;
      width = list.clientWidth;
      list.scrollTo({ left: targetRef.current * width, behavior: "instant" });
    });

    observer.observe(list);
    list.addEventListener("scroll", onScroll, { passive: true });
    list.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      window.clearTimeout(restTimer);
      window.clearTimeout(wheelTimer);
      observer.disconnect();
      list.removeEventListener("scroll", onScroll);
      list.removeEventListener("wheel", onWheel);
    };
  }, []);

  // Left and right keys work whenever the gallery fills most of the screen.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      )
        return;
      const rect = listRef.current?.getBoundingClientRect();
      if (!rect?.height || rect.bottom < window.innerHeight / 2) return;
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <>
      <ol ref={listRef} className="home-gallery__list">
        {paintings.map((work, index) => {
          const ratio = ratios[work.slug];
          const turned = turns[work.slug] ?? 0;
          const style = {
            "--ratio": ratio ?? 1,
            "--shown-ratio": ratio ? (turned % 2 ? 1 / ratio : ratio) : 1,
            "--turn": `${turned * 90}deg`,
          } as CSSProperties;
          return (
            <li key={work.slug} className="home-gallery__panel">
              <figure
                className="home-gallery__figure"
                style={style}
                data-ready={ratio ? "" : undefined}
                data-sideways={turned % 2 ? "" : undefined}
              >
                <div className="home-gallery__stage">
                  <Link
                    href={`/paintings/${work.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    prefetch={false}
                    className="home-gallery__link"
                  >
                    {work.thumbnail && index < loaded ? (
                      // CSS sizes the painting from the file's own proportions, so all of
                      // it shows. `loaded` decides when to fetch; lazy loading would wait
                      // until the painting slid in.
                      <Image
                        src={work.thumbnail}
                        alt={
                          PAINTING_ALT[work.slug] ?? `${work.title}, painting`
                        }
                        width={1200}
                        height={900}
                        sizes="(max-width: 1200px) 100vw, 1200px"
                        loading="eager"
                        draggable={false}
                        onLoad={({ currentTarget: image }) => {
                          const value =
                            image.naturalWidth / image.naturalHeight;
                          setRatios((prev) => ({
                            ...prev,
                            [work.slug]: value,
                          }));
                        }}
                        className="home-gallery__image"
                      />
                    ) : null}
                    <span className="sr-only">
                      {work.title} (opens in a new tab)
                    </span>
                  </Link>
                </div>
                <figcaption className="home-gallery__caption">
                  <WallLabel work={work} />
                  <div className="home-gallery__foot">
                    <span className="home-gallery__count">
                      {index + 1} / {paintings.length}
                    </span>
                    {ROTATING_PAINTINGS.has(work.slug) ? (
                      <button
                        type="button"
                        className="home-gallery__rotate"
                        aria-label={`Rotate ${work.title} a quarter turn`}
                        onClick={() =>
                          setTurns((prev) => ({
                            ...prev,
                            [work.slug]: (prev[work.slug] ?? 0) + 1,
                          }))
                        }
                      >
                        Rotate
                      </button>
                    ) : null}
                  </div>
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ol>

      {/* aria-disabled, not disabled, so keyboard focus stays put at either end. */}
      <button
        type="button"
        className="home-gallery__arrow home-gallery__arrow--prev"
        aria-label="Previous painting"
        aria-disabled={current === 0}
        onClick={() => move(-1)}
      >
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
        >
          <path
            d="M10 3 5 8 10 13"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <button
        type="button"
        className="home-gallery__arrow home-gallery__arrow--next"
        aria-label="Next painting"
        aria-disabled={current === last}
        onClick={() => move(1)}
      >
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
        >
          <path
            d="M6 3 11 8 6 13"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <p className="sr-only" aria-live="polite">
        {paintings[current]?.title}, {current + 1} of {paintings.length}
      </p>
    </>
  );
}
