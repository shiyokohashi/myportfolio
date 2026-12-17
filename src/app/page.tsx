import { HomeColophon } from "@/components/HomeColophon";
import { HomeDesktop } from "@/components/HomeDesktop";
import { HomeGallery } from "@/components/HomeGallery";
import { HomeHero } from "@/components/HomeHero";
import { HomeIntro } from "@/components/HomeIntro";
import { HomeBranding, HomeProductWork } from "@/components/HomeWork";
import { PAINTINGS } from "@/data/paintings";

/** The gallery opens on Ride or Die; the rest follow the archive's order. */
const FIRST_PAINTING = "horse-faces";

const GALLERY_PAINTINGS = [
  ...PAINTINGS.filter((work) => work.slug === FIRST_PAINTING),
  ...PAINTINGS.filter((work) => work.slug !== FIRST_PAINTING),
];

/**
 * Paintings one scroll up. The page opens on who I am, with the MacBook
 * most of the way onto the screen; product work and branding follow below it.
 */
export default function Home() {
  return (
    <HomeGallery paintings={GALLERY_PAINTINGS}>
      <HomeHero />
      <HomeDesktop />
      <HomeProductWork />
      <HomeBranding />
      <HomeIntro layout="desktop" />
      <HomeColophon />
    </HomeGallery>
  );
}
