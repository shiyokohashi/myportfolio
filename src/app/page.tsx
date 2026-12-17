import { HomeColophon } from "@/components/HomeColophon";
import { HomeDesktop } from "@/components/HomeDesktop";
import { HomeGallery } from "@/components/HomeGallery";
import { HomeIntro } from "@/components/HomeIntro";
import { HomeSelectedProjects } from "@/components/HomeSelectedProjects";
import { PAINTINGS } from "@/data/paintings";

/** The gallery opens on Ride or Die; the rest follow the archive's order. */
const FIRST_PAINTING = "horse-faces";

const GALLERY_PAINTINGS = [
  ...PAINTINGS.filter((work) => work.slug === FIRST_PAINTING),
  ...PAINTINGS.filter((work) => work.slug !== FIRST_PAINTING),
];

export default function Home() {
  return (
    <HomeGallery paintings={GALLERY_PAINTINGS}>
      <HomeDesktop />
      <HomeSelectedProjects />
      <HomeIntro layout="desktop" />
      <HomeColophon />
    </HomeGallery>
  );
}
