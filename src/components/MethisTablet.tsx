"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

const PORTFOLIO = "https://methis.shiyoohashi.com/portfolio";
/** ?view keeps the tablet look-only, even for me when I'm signed in to Methis. */
const PORTFOLIO_VIEW = `${PORTFOLIO}?view`;

/**
 * A tablet lying under the notebook, showing my work as a Methis constellation.
 * It starts behind a clear cover so scrolling past doesn't zoom the sky; one
 * click hands the mouse to it. It can also be opened in its own tab.
 */
export function MethisTablet({ className }: { className?: string }) {
  const [exploring, setExploring] = useState(false);

  return (
    <figure
      className={cn(
        // The same size as the notebook above it, out of the intro's narrow column.
        "w-[80vw] max-w-none [margin-inline:calc((100%-80vw)/2)]",
        className,
      )}
    >
      <div className="rounded-[1.6rem] bg-[#1c1c1e] p-2.5 shadow-[0_1px_2px_rgb(40_30_20/0.14),0_8px_18px_-6px_rgb(40_30_20/0.18),0_28px_56px_-18px_rgb(40_30_20/0.24)] ring-1 ring-black/40 sm:rounded-[2.2rem] sm:p-4">
        <div className="relative aspect-[3/4] overflow-hidden rounded-[1rem] bg-black sm:aspect-[3/2] sm:rounded-[1.25rem]">
          <iframe
            src={PORTFOLIO_VIEW}
            title="My work as a Methis constellation"
            loading="lazy"
            className="absolute inset-0 h-full w-full border-0"
          />
          {exploring ? null : (
            <button
              type="button"
              onClick={() => setExploring(true)}
              className="group absolute inset-0 flex items-center justify-center bg-transparent"
              aria-label="Explore my work in Methis here"
            >
              <span className="rounded-full bg-white/90 px-4 py-2 text-sm text-zinc-900 shadow-sm transition group-hover:bg-white">
                Click to explore
              </span>
            </button>
          )}
        </div>
      </div>
      <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm leading-relaxed text-zinc-500">
        <span>My work, mapped in Methis.</span>
        <a
          href={PORTFOLIO}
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
