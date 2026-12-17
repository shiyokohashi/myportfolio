import { HomeColophon } from "@/components/HomeColophon";
import { HomeDesktop } from "@/components/HomeDesktop";
import { HomeGallery } from "@/components/HomeGallery";
import { HomeIntro } from "@/components/HomeIntro";
import { HomeLetter } from "@/components/HomeLetter";
import { PAINTINGS } from "@/data/paintings";

export const metadata = {
  title: "MacBook desktop with a letter",
  robots: { index: false, follow: false },
};

const FIRST_PAINTING = "horse-faces";

const GALLERY_PAINTINGS = [
  ...PAINTINGS.filter((work) => work.slug === FIRST_PAINTING),
  ...PAINTINGS.filter((work) => work.slug !== FIRST_PAINTING),
];

/** The homepage as it was with the "Let's talk" envelope at the bottom. */
export default function HomeLetterLabPage() {
  return (
    <HomeGallery paintings={GALLERY_PAINTINGS}>
      <HomeDesktop />
      <HomeIntro layout="desktop" />
      <HomeLetter />
      <HomeColophon />
    </HomeGallery>
  );
}
