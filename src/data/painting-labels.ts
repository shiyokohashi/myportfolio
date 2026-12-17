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
export const PAINTING_NOTES: Record<string, string> = {};
