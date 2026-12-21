export type HomeIteration = {
  id: string;
  title: string;
  /** Short label, e.g. "Current" */
  badge?: string;
  description: string;
  /** Drop screenshots in public/images/home-iterations/ */
  image?: string;
  video?: string;
  liveHref?: string;
  liveLabel?: string;
};

export const HOME_ITERATIONS: HomeIteration[] = [
  {
    id: "macbook-desktop",
    title: "MacBook desktop with the birds",
    badge: "Previous",
    description:
      "Who I am up top, then a MacBook whose desktop is an open sky of birds that hear the room, with my work in its folders; product work and branding below, my work mapped in Methis, and the notebook to close.",
    image: "/images/home-iterations/macbook-desktop.webp",
    liveHref: "/lab/home/macbook",
    liveLabel: "Try live",
  },
  {
    id: "photo-desktop",
    title: "Desktop on a black-and-white photo",
    description:
      "The desktop before the birds: apps, folders and a dock over a black-and-white photo of me in a field.",
    image: "/images/home-iterations/photo-desktop.webp",
    liveHref: "/lab/home/draft",
    liveLabel: "Try live",
  },
  {
    id: "glass-corridor",
    title: "Glass horse corridor",
    description:
      "The last live homepage — a 3D horse galloping through a glass corridor. Scroll to fade into the rest of the page.",
    video: "/videos/glass-corridor.mov",
    image: "/images/home-iterations/glass-corridor-wide.png",
    liveHref: "/point-cloud-horse",
    liveLabel: "Try live",
  },
  {
    id: "carousel-hero",
    title: "Carousel galloping horse",
    description:
      "Sprite horse running along the bottom, project cards sliding past, and a speed slider tied to the grass background.",
    video: "/videos/carousel-hero.mov",
    liveHref: "/lab/home/carousel",
    liveLabel: "Try live",
  },
  {
    id: "sketchbook",
    title: "Sketchbook spread",
    description:
      "Earlier homepage mock — projects, paintings, and journalism arranged like an open sketchbook.",
    image: "/images/home-iterations/sketchbook.png",
    video: "/videos/portfolio-sketchbook.mov",
    liveHref: "/projects/portfolio-sketchbook",
    liveLabel: "View mock",
  },
  {
    id: "earliest-website",
    title: "My earliest website",
    description:
      "First portfolio site on Readymag — hand-drawn sketchbook layout with journalism, art, and graphic design.",
    image: "/images/home-iterations/earliest-website.png",
    liveHref: "https://readymag.website/u2798158916/4888419/",
    liveLabel: "View site",
  },
];
