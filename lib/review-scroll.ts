export const REVIEW_SCROLL_SPEED = 32; // Pixels per second; independent of screen refresh rate.
export const REVIEW_SCROLL_IDLE_MS = 1200;

// Keep the visible position within the middle of three identical groups.
export function wrapReviewScroll(position: number, groupWidth: number) {
  if (!Number.isFinite(position) || !Number.isFinite(groupWidth) || groupWidth <= 0) return 0;
  return groupWidth + ((position - groupWidth) % groupWidth + groupWidth) % groupWidth;
}
