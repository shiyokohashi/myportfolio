/**
 * How much an element is scaled on screen. Pointer positions are in screen
 * pixels, so a drag inside the scaled MacBook display has to be divided by this
 * to keep the thing being dragged under the cursor.
 */
export function renderedScale(element: HTMLElement | null): number {
  if (!element?.offsetWidth) return 1;
  return element.getBoundingClientRect().width / element.offsetWidth || 1;
}
