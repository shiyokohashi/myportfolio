"use client";

import { useState } from "react";

const DEMO = "https://methis.shiyoohashi.com/demo";

/**
 * The live Methis sandbox as the case study's cover. It starts behind a
 * clear cover so scrolling the page doesn't zoom the sky; one click hands the
 * mouse to the sandbox. It fills the tablet it's shown in.
 */
export function MethisSandbox() {
  const [playing, setPlaying] = useState(false);

  return (
    <div>
      <iframe
        src={DEMO}
        title="The Methis sandbox: drag things around, connect them, and write why"
        className="absolute inset-0 h-full w-full border-0"
        allow="clipboard-read; clipboard-write"
      />
      {playing ? null : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex items-center justify-center bg-transparent"
          aria-label="Play with the Methis sandbox here"
        >
          <span className="rounded-full bg-white/90 px-4 py-2 text-sm text-zinc-900 shadow-sm transition group-hover:bg-white">
            Click to play with it
          </span>
        </button>
      )}
    </div>
  );
}

export const METHIS_DEMO = DEMO;
