import { HomeIterationsPanel } from "@/components/HomeIterationsPanel";
import { PAGE_GUTTER, SITE_SURFACE } from "@/lib/layout";
import { cn } from "@/lib/utils";

/** The last line of the homepage: where the heading typeface comes from. */
export function HomeColophon() {
  return (
    <footer className={cn("relative z-40 pb-12 pt-4", SITE_SURFACE, PAGE_GUTTER)}>
      <p className="mx-auto max-w-xl text-balance text-center font-display text-base leading-relaxed text-zinc-600">
        The headings are set in Scral Serif, the typeface I made for{" "}
        <a
          href="https://scral.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-900 underline underline-offset-4 transition-opacity hover:opacity-70"
        >
          scral
        </a>
        .
        <span className="block text-balance">
          It&rsquo;s a mutt of two open-source typefaces, Crimson Text and Tinos.
        </span>
        <span className="block text-balance">
          I am an avid reader, and it was inspired by the default text in PDFs you download online.
        </span>
      </p>
      {/* Earlier versions of this homepage, for the curious. */}
      <p className="mt-8 text-center">
        <HomeIterationsPanel variant="page" />
      </p>
    </footer>
  );
}
