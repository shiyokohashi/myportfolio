import type { PortfolioWork } from "@/types/portfolio";

export type PaintingDimensions = {
  widthIn: number;
  heightIn: number;
};

const SKETCH_DEFAULT: PaintingDimensions = { widthIn: 9, heightIn: 12 };

/**
 * One scale for the whole archive, like canvases hung on a wall: the row is
 * WALL_IN inches wide on desktop, so a 40" canvas is always twice a 20" one.
 */
export const WALL_IN = 50;
/** Space between canvases hung side by side. */
export const GAP_IN = 3;
/** Phones stack one per row; the widest canvas spans the screen. */
export const MOBILE_WALL_IN = 40;

/** Parse physical size from summary text, e.g. "2023 · 30×40 · Oil on canvas". */
export function parsePaintingDimensions(
  summary: string,
): PaintingDimensions | null {
  const match = summary.match(/(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)/i);
  if (!match) return null;

  return {
    widthIn: Number.parseFloat(match[1]),
    heightIn: Number.parseFloat(match[2]),
  };
}

/** Canvas size as hung — `canvasIn` when set (summaries list short side first). */
export function getPaintingDimensions(work: PortfolioWork): PaintingDimensions {
  if (work.canvasIn) return { widthIn: work.canvasIn.width, heightIn: work.canvasIn.height };
  return parsePaintingDimensions(work.summary) ?? SKETCH_DEFAULT;
}

/** Hang canvases left to right, starting a new row when the next won't fit the wall. */
export function buildPaintingRows(items: PortfolioWork[]): PortfolioWork[][] {
  const rows: PortfolioWork[][] = [];
  let row: PortfolioWork[] = [];
  let used = 0;

  for (const work of items) {
    const width = getPaintingDimensions(work).widthIn;
    const needed = row.length ? used + GAP_IN + width : width;
    if (row.length && needed > WALL_IN) {
      rows.push(row);
      row = [work];
      used = width;
    } else {
      row.push(work);
      used = needed;
    }
  }
  if (row.length) rows.push(row);
  return rows;
}

/** Share of the row (desktop) and of the screen (phones) a canvas takes, as CSS percentages. */
export function paintingWidths(work: PortfolioWork): { desktop: string; mobile: string } {
  const { widthIn } = getPaintingDimensions(work);
  return {
    desktop: `${(widthIn / WALL_IN) * 100}%`,
    mobile: `${Math.min(100, (widthIn / MOBILE_WALL_IN) * 100)}%`,
  };
}
