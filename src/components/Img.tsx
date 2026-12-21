import { altOf, type Photo } from '../data/site';
import { images } from '../lib/images';

type Props = {
  photo: Photo | string;
  alt?: string;
  /** CSS `sizes` hint so the browser picks the smallest adequate file */
  sizes?: string;
  className?: string;
  /** above-the-fold images: load eagerly with high priority (helps LCP) */
  priority?: boolean;
};

/** <picture> with responsive WebP sources, a JPG/PNG fallback and intrinsic width/height (no layout shift). */
export default function Img({ photo, alt, sizes = '(min-width: 1024px) 33vw, 100vw', className, priority }: Props) {
  const p: Photo = typeof photo === 'string' ? { src: photo, title: alt ?? '' } : photo;
  const meta = images[p.src];
  const base = p.src.replace(/\.(jpe?g|png)$/i, '');
  const priorityAttrs = priority ? ({ fetchpriority: 'high' } as Record<string, string>) : {};
  const imgEl = (
    <img
      src={p.src}
      alt={alt ?? altOf(p)}
      width={meta?.w}
      height={meta?.h}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      className={className}
      {...priorityAttrs}
    />
  );
  if (!meta) return imgEl;
  return (
    <picture className="contents">
      <source type="image/webp" srcSet={meta.webp.map((w) => `${base}-${w}w.webp ${w}w`).join(', ')} sizes={sizes} />
      {imgEl}
    </picture>
  );
}
