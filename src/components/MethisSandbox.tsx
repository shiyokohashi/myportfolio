"use client";

import { useState } from "react";

const DEMO = "https://methis.shiyoohashi.com/demo";
const PORTFOLIO = "https://methis.shiyoohashi.com/portfolio";

/**
 * A live Methis page that fills the tablet it's shown in. It starts behind a clear cover so
 * scrolling the page doesn't zoom the sky; one click hands the mouse to it.
 */
function MethisLive({
  src,
  title,
  cue,
}: {
  src: string;
  title: string;
  cue: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        className="absolute inset-0 h-full w-full border-0"
        allow="clipboard-read; clipboard-write"
      />
      {playing ? null : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex items-center justify-center bg-transparent"
          aria-label={`${cue}: ${title}`}
        >
          <span className="rounded-full bg-white/90 px-4 py-2 text-sm text-zinc-900 shadow-sm transition group-hover:bg-white">
            {cue}
          </span>
        </button>
      )}
    </div>
  );
}

/** The Methis sandbox: anyone can drag things around, connect them, and write why. */
export function MethisSandbox() {
  return (
    <MethisLive
      src={DEMO}
      title="The Methis sandbox: drag things around, connect them, and write why"
      cue="Click to play with it"
    />
  );
}

/** My own portfolio as a Methis board, look-only (?view keeps it so even when I'm signed in). */
export function MethisPortfolio() {
  return (
    <MethisLive
      src={`${PORTFOLIO}?view`}
      title="My work, mapped in Methis"
      cue="Click to explore"
    />
  );
}

export const METHIS_DEMO = DEMO;
export const METHIS_PORTFOLIO = PORTFOLIO;
