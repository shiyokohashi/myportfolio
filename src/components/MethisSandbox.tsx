"use client";

import { useState } from "react";

const DEMO = "https://methis.shiyoohashi.com/demo";

/**
 * The live Methis sandbox as the case study's cover. It starts behind a
 * clear cover so scrolling the page doesn't zoom the sky; one click hands the
 * mouse to the sandbox. It can also be opened in its own tab.
 */
export function MethisSandbox() {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden bg-black sm:aspect-[16/10]">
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
      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm leading-relaxed text-zinc-500">
        <span>The live sandbox. Your changes stay in your browser.</span>
        <a
          href={DEMO}
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-900 underline underline-offset-4 hover:opacity-65"
        >
          Open in a new tab ↗
        </a>
      </figcaption>
    </figure>
  );
}
