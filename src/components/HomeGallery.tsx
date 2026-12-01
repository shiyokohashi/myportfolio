"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

import { InlineScript } from "@/components/InlineScript";
import { PRELOAD_AHEAD, PaintingCarousel } from "@/components/PaintingCarousel";
import {
  HOME_GALLERY_ID,
  HOME_MAIN_ID,
  attachGallery,
  finishHomeRestore,
  homeScrollKey,
  homeScrollScript,
  placeHome,
  saveHomeScroll,
  scrollBehavior,
} from "@/lib/homeScroll";
import { addWheelStep } from "@/lib/wheelStep";
import type { PortfolioWork } from "@/types/portfolio";

import "./home-gallery.css";

type HomeGalleryProps = {
  paintings: PortfolioWork[];
  /** The desktop and everything below it. */
  children: ReactNode;
};

/**
 * Homepage layout with a one-screen paintings gallery above the desktop. Scroll
 * up to reach it; inside, the paintings run sideways.
 *
 * In the DOM the desktop comes first, so Tab and screen readers start where the
 * page opens; CSS puts the gallery above it.
 */
export function HomeGallery({ paintings, children }: HomeGalleryProps) {
  const mainRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const toGalleryRef = useRef<HTMLButtonElement>(null);
  const [initialLoad, setInitialLoad] = useState(0);

  // Client navigation: position against the desktop-first layout before paint.
  // Next.js then applies its own scroll, also against that layout.
  useLayoutEffect(() => {
    if (!galleryRef.current?.hasAttribute("data-attached")) placeHome();
  }, []);

  useEffect(() => {
    const main = mainRef.current;
    const gallery = galleryRef.current;
    if (!main || !gallery) return;

    history.scrollRestoration = "manual";
    attachGallery();
    const stopRestore = finishHomeRestore(main);

    let height = 0;
    let anchor = { inMain: true, value: 0 };
    let saved: { key: string | null; offset: number } | null = null;

    /** Remember where we are, or hold that place if the gallery changed height. */
    const sync = () => {
      if (!main.isConnected) return;
      const nextHeight = gallery.offsetHeight;
      if (!nextHeight) return;

      if (height && nextHeight !== height) {
        const top = anchor.inMain ? nextHeight + anchor.value : anchor.value * nextHeight;
        height = nextHeight;
        window.scrollTo({ top, behavior: "instant" });
        return;
      }

      height = nextHeight;
      const y = window.scrollY;
      // 1px of slack: scroll positions can be fractional.
      const inMain = y >= height - 1;
      anchor = inMain ? { inMain, value: Math.max(0, y - height) } : { inMain, value: y / height };
      saved = { key: homeScrollKey(), offset: inMain ? anchor.value : 0 };

      if (!inMain) setInitialLoad(1 + PRELOAD_AHEAD);
    };

    const flush = () => {
      if (saved) saveHomeScroll(saved.key, saved.offset);
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(gallery);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("pagehide", flush);
    const removeWheelStep = addWheelStep(() => gallery.offsetHeight);

    return () => {
      stopRestore();
      removeWheelStep();
      observer.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("pagehide", flush);
      flush();
      history.scrollRestoration = "auto";
    };
  }, []);

  // Fetch the first painting only once the desktop has finished loading.
  useEffect(() => {
    let timer = 0;
    const preload = () => {
      timer = window.setTimeout(() => setInitialLoad((count) => Math.max(count, 1)), 600);
    };
    if (document.readyState === "complete") preload();
    else window.addEventListener("load", preload, { once: true });
    return () => {
      window.removeEventListener("load", preload);
      window.clearTimeout(timer);
    };
  }, []);

  const goToGallery = () => {
    const gallery = galleryRef.current;
    gallery?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
    gallery
      ?.querySelector<HTMLElement>(".home-gallery__arrow--next")
      ?.focus({ preventScroll: true });
  };

  const goToDesktop = () => {
    mainRef.current?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
    toGalleryRef.current?.focus({ preventScroll: true });
  };

  return (
    <div className="home-stack">
      <div ref={mainRef} id={HOME_MAIN_ID} className="home-stack__main">
        <button
          ref={toGalleryRef}
          type="button"
          className="home-gallery__skip"
          onClick={goToGallery}
        >
          View paintings gallery
        </button>
        {children}
      </div>

      <section
        ref={galleryRef}
        id={HOME_GALLERY_ID}
        className="home-gallery"
        aria-label="Paintings gallery"
        suppressHydrationWarning
      >
        <PaintingCarousel paintings={paintings} initialLoad={initialLoad} />
        <div className="home-gallery__bar">
          <button type="button" className="home-gallery__back" onClick={goToDesktop}>
            Desktop
            <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 6 8 11 13 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </section>

      <InlineScript html={homeScrollScript()} />
    </div>
  );
}
