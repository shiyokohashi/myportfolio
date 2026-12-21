import { HomeContactLinks } from "@/components/HomeContactLinks";
import { PAGE_GUTTER, SITE_SURFACE } from "@/lib/layout";
import { cn } from "@/lib/utils";

/** The MacBook homepage's first screen, kept as it was: who I am in one line, then how to reach me. */
export function MacbookHero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className={cn(
        "relative z-40 pt-24 pb-4 sm:pt-32 sm:pb-6",
        SITE_SURFACE,
        PAGE_GUTTER,
      )}
    >
      <div className="mx-auto w-full max-w-6xl">
        <h1
          id="hero-heading"
          className="font-display text-4xl text-zinc-900 sm:text-5xl"
        >
          Shiyo Ohashi
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-snug text-zinc-800 text-balance sm:text-xl">
          Designer and builder, studying Cognitive Science at UC San Diego.
        </p>
        <p className="mt-1.5 text-lg leading-snug text-zinc-500 sm:text-xl">
          I bring whimsy to tech.
        </p>
        <HomeContactLinks className="mt-7" />
      </div>
    </section>
  );
}
