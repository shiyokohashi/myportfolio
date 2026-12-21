import { HomeColophon } from "@/components/HomeColophon";
import { HomeDesktop } from "@/components/HomeDesktop";
import { HomeGallery } from "@/components/HomeGallery";
import { HomeIntro } from "@/components/HomeIntro";
import { MethisTablet } from "@/components/MethisTablet";
import { HomeBranding, HomeProductWork } from "@/components/HomeWork";
import { PAINTINGS } from "@/data/paintings";
import { PAGE_GUTTER, SITE_SURFACE } from "@/lib/layout";
import { cn } from "@/lib/utils";

import { MacbookHero } from "./MacbookHero";

export const metadata = {
  title: "Home (MacBook desktop)",
  robots: { index: false, follow: false },
};

/** The gallery opens on Ride or Die; the rest follow the archive's order. */
const FIRST_PAINTING = "horse-faces";

const GALLERY_PAINTINGS = [
  ...PAINTINGS.filter((work) => work.slug === FIRST_PAINTING),
  ...PAINTINGS.filter((work) => work.slug !== FIRST_PAINTING),
];

/**
 * A past homepage, saved as it was in December 2026: who I am, the MacBook desktop
 * with the birds, product work and branding, my work mapped in Methis, then the
 * notebook (who I am, how to reach me). Paintings one scroll up.
 */
export default function MacbookHomePage() {
  return (
    <HomeGallery paintings={GALLERY_PAINTINGS}>
      <MacbookHero />
      <HomeDesktop />
      <HomeProductWork />
      <HomeBranding />
      {/* All the work above, connected; then the notebook (who I am, how to reach me) closes the page. */}
      <section
        aria-label="My work, mapped in Methis"
        className={cn(
          "relative z-40 flex justify-center",
          SITE_SURFACE,
          PAGE_GUTTER,
        )}
      >
        <MethisTablet />
      </section>
      <HomeIntro layout="desktop" />
      <HomeColophon />
    </HomeGallery>
  );
}
