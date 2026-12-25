/**
 * Count something a visitor did. Does nothing when the counter is absent: on
 * previews, while developing, or when the visitor blocks it.
 * Links and buttons can carry data-umami-event instead of calling this.
 */
export function track(name, data) {
  try {
    window.umami?.track(name, data);
  } catch {
    // Counting must never get in the way of the page.
  }
}
