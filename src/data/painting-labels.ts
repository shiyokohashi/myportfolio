/** Extras for the paintings in the homepage gallery, keyed by slug (see paintings.ts). */

/** Paintings meant to be seen more than one way up. Only these get a Rotate button. */
export const ROTATING_PAINTINGS = new Set([
  "tiger-daughter-2026",
  "horse-faces", // Ride or Die
  "group-portraits", // Portrait Mode
  "teething-2024",
]);

/**
 * Optional text for a painting's wall label. Without it, the label has just the
 * artist, title, year, medium and size. Example:
 *
 *   "horse-faces": "What I was thinking about when I painted this.",
 */
export const PAINTING_NOTES: Record<string, string> = {
  "horse-faces": "My mother and I: in all lives & this one too.",
  "untitled-2025":
    "You'll notice this is the only painting with green. It's because I never learned acrylics until much later, and I could never quite figure out how to mix green with oils.",
  "getting-ready-2023": // Girl Dinner
    "One of my very first paintings, taken of my friends on my 17th birthday. My senior thesis for AP Art was “What's in the Kitchen.” I still stand by the heart of the home being the kitchen.",
  "portrait-mode": // Diptych: Momdonna
    "If the kitchen is the heart of the home, then my mother is the equivalent for our family. (My art teacher wasn't too happy when I submitted this for my theme.)",
  "girl-dinner-2023": // Diptych: And Child
    "She was a little happier about this one.",
};
