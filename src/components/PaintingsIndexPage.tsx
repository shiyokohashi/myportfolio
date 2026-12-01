import Image from "next/image";
import Link from "next/link";

import { PAGE_GUTTER } from "@/lib/layout";
import {
  GAP_IN,
  WALL_IN,
  buildPaintingRows,
  getPaintingDimensions,
  paintingWidths,
} from "@/lib/paintingDimensions";
import { cn } from "@/lib/utils";
import type { PortfolioWork } from "@/types/portfolio";

function groupItems(items: PortfolioWork[]) {
  if (!items.some((item) => item.group)) {
    return [{ label: null as string | null, items }];
  }

  const sections = new Map<string, PortfolioWork[]>();

  for (const item of items) {
    const key = item.group ?? "Work";
    const list = sections.get(key) ?? [];
    list.push(item);
    sections.set(key, list);
  }

  return [...sections.entries()].map(([label, sectionItems]) => ({
    label,
    items: sectionItems,
  }));
}

function PaintingTile({ work, basePath }: { work: PortfolioWork; basePath: string }) {
  const imageCount = work.images?.length ?? 1;
  const isRemote = work.thumbnail?.startsWith("http");
  const dims = getPaintingDimensions(work);
  const widths = paintingWidths(work);

  return (
    <article
      // Width is the canvas's real size on one shared scale, so pieces compare true to life.
      className="min-w-0 shrink-0 w-[var(--paint-w-mobile)] sm:w-[var(--paint-w-desktop)]"
      style={
        {
          "--paint-w-mobile": widths.mobile,
          "--paint-w-desktop": widths.desktop,
        } as React.CSSProperties
      }
    >
      <div className="mb-3 flex items-baseline justify-between gap-4 text-sm text-zinc-900">
        <h2 className="min-w-0 font-display font-bold text-lg sm:text-xl">{work.title}</h2>
        <span className="shrink-0 tabular-nums text-zinc-500">
          ({imageCount})
        </span>
      </div>

      <Link
        href={`${basePath}/${work.slug}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group block"
      >
        {work.thumbnail ? (
          <Image
            src={work.thumbnail}
            alt=""
            width={Math.round(dims.widthIn * 80)}
            height={Math.round(dims.heightIn * 80)}
            className="h-auto w-full transition-opacity duration-300 group-hover:opacity-90"
            sizes={`(max-width: 640px) ${widths.mobile.replace("%", "vw")}, ${widths.desktop.replace("%", "vw")}`}
            unoptimized={isRemote}
          />
        ) : (
          <div
            className="aspect-[4/3] w-full"
            style={{
              background: work.color
                ? `linear-gradient(135deg, ${work.color}44 0%, ${work.color}18 100%)`
                : "linear-gradient(135deg, #e4e4e7 0%, #f4f4f5 100%)",
            }}
          />
        )}
      </Link>
    </article>
  );
}

type PaintingsIndexPageProps = {
  title: string;
  items: PortfolioWork[];
  basePath: string;
};

/** Editorial paintings archive — size follows physical canvas dimensions. */
export function PaintingsIndexPage({
  title,
  items,
  basePath,
}: PaintingsIndexPageProps) {
  const sections = groupItems(items);

  return (
    <main className={cn("relative z-10 pb-40 pt-28 sm:pb-48 sm:pt-32 lg:pt-36", PAGE_GUTTER)}>
      <div className="mx-auto w-full max-w-[min(1680px,100%)]">
        <header className="border-b border-zinc-200 pb-8">
          <h1 className="font-display font-bold text-4xl tracking-tight text-zinc-900 sm:text-5xl">
            {title}
          </h1>
        </header>

        {items.length === 0 ? (
          <p className="mt-12 text-sm text-zinc-500">No paintings yet.</p>
        ) : (
          <div className="mt-12 space-y-20 sm:mt-16 sm:space-y-24">
            {sections.map(({ label, items: sectionItems }) => (
              <section key={label ?? "all"}>
                {label ? (
                  <p className="mb-10 text-sm text-zinc-400">
                    {label}
                  </p>
                ) : null}

                <div className="flex flex-col gap-14 sm:gap-16 lg:gap-20">
                  {buildPaintingRows(sectionItems).map((row, rowIndex) => (
                    // Hung along a shared centre line, spaced like canvases on a wall.
                    <div
                      key={`${label ?? "all"}-${rowIndex}`}
                      className="flex flex-col items-center gap-14 sm:flex-row sm:justify-center sm:gap-x-[var(--paint-gap)]"
                      style={{ "--paint-gap": `${(GAP_IN / WALL_IN) * 100}%` } as React.CSSProperties}
                    >
                      {row.map((work) => (
                        <PaintingTile key={work.slug} work={work} basePath={basePath} />
                      ))}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
