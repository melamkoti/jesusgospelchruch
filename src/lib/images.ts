import manifest from '../data/images.json';

type Entry = { w: number; h: number; webp: number[] };
export const images = manifest as Record<string, Entry>;

/** URL of the largest WebP (or original) for an image, e.g. for lightboxes. */
export function largeSrc(src: string) {
  const meta = images[src];
  if (!meta) return src;
  return `${src.replace(/\.(jpe?g|png)$/i, '')}-${meta.webp[meta.webp.length - 1]}w.webp`;
}

