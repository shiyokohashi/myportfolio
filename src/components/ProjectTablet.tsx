import type { ReactNode } from "react";

import { ScaledFrame } from "@/components/ScaledFrame";

import { cn } from "@/lib/utils";

/**
 * A tablet for a project's live demo, at the size the Methis tablet had on the old homepage:
 * 80% of the window, out of the page's column. Whatever goes in fills its screen.
 */
export function ProjectTablet({
  children,
  caption,
  href,
  className,
}: {
  children: ReactNode;
  /** A line under the tablet. */
  caption?: ReactNode;
  /** Where "Open in a new tab" goes, if the demo has a page of its own. */
  href?: string;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "w-[80vw] max-w-none [margin-inline:calc((100%-80vw)/2)]",
        className,
      )}
    >
      <div className="rounded-[1.6rem] bg-[#1c1c1e] p-2.5 shadow-[0_1px_2px_rgb(40_30_20/0.14),0_8px_18px_-6px_rgb(40_30_20/0.18),0_28px_56px_-18px_rgb(40_30_20/0.24)] ring-1 ring-black/40 sm:rounded-[2.2rem] sm:p-4">
        <div
          className={cn(
            "relative isolate aspect-[3/4] overflow-hidden rounded-[1rem] bg-black sm:aspect-[3/2] sm:rounded-[1.25rem]",
            // The demo fills the screen, whatever shape it would take on its own.
            "[&>*]:absolute! [&>*]:inset-0! [&>*]:h-full! [&>*]:w-full! [&>*]:aspect-auto! [&>*]:min-h-0!",
          )}
        >
          {children}
        </div>
      </div>
      {caption || href ? (
        <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm leading-relaxed text-zinc-500">
          {caption ? <span>{caption}</span> : <span />}
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-900 underline underline-offset-4 hover:opacity-65"
            >
              Open in a new tab ↗
            </a>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

/**
 * A demo that's a page of its own, shown in the tablet. A desktop app needs room, so on a
 * narrow screen the page is laid out at least `minWidth` wide and scaled down to fit.
 */
export function SandboxFrame({
  src,
  title,
  minWidth = 900,
}: {
  src: string;
  title: string;
  minWidth?: number;
}) {
  return <ScaledFrame src={src} title={title} minWidth={minWidth} />;
}
