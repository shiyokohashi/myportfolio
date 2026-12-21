import { HomeColophon } from "@/components/HomeColophon";
import { HomeGallery } from "@/components/HomeGallery";
import { HomeIntro } from "@/components/HomeIntro";
import { HomeRotation } from "@/components/HomeRotation";
import { HomeBranding, HomeProductWork } from "@/components/HomeWork";
import { PAINTINGS } from "@/data/paintings";

/** The gallery opens on Ride or Die; the rest follow the archive's order. */
const FIRST_PAINTING = "horse-faces";

const GALLERY_PAINTINGS = [
  ...PAINTINGS.filter((work) => work.slug === FIRST_PAINTING),
  ...PAINTINGS.filter((work) => work.slug !== FIRST_PAINTING),
];

/**
 * Paintings one scroll up. The page opens on my head, turning, with my work
 * projected onto it; product work and branding follow below it, then the notebook.
 */
export default function Home() {
  return (
    <HomeGallery paintings={GALLERY_PAINTINGS}>
      <HomeRotation />
      <HomeProductWork />
      <HomeBranding />
      {/* Then the notebook (who I am, how to reach me) closes the page. */}
      <HomeIntro layout="desktop" />
      <HomeColophon />
    </HomeGallery>
  );
}
