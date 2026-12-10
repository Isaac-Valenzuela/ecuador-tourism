/**
 * Builds a responsive Unsplash CDN URL from a photo id.
 * All photos are served by images.unsplash.com under the Unsplash License.
 */
export function unsplash(photoId: string, width = 1600): string {
  return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&q=80`
}

export const heroImage = unsplash('1585409677983-0f6c41ca9c3b', 2000)
