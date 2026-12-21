import { useState } from 'react';
import Lightbox from './Lightbox';
import Img from './Img';
import type { Photo } from '../data/site';

type Props = {
  photos: Photo[];
  /** masonry keeps every photo whole; "tiles" crops to equal tiles */
  layout?: 'masonry' | 'tiles';
  dark?: boolean;
  numbered?: boolean;
  allowDownload?: boolean;
};

/** Photos with visible captions (<figcaption>) that open in a full-screen viewer. */
export default function PhotoGrid({ photos, layout = 'masonry', dark, numbered, allowDownload }: Props) {
  const [active, setActive] = useState<number | null>(null);
  const tiles = layout === 'tiles';

  return (
    <>
      <div
        className={
          photos.length === 1
            ? 'grid grid-cols-1'
            : tiles
            ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-5 sm:gap-x-5 sm:gap-y-6'
            : 'columns-2 lg:columns-3 gap-3 sm:gap-6 [&>*]:mb-3 sm:[&>*]:mb-6'
        }
      >
        {photos.map((photo, i) => (
          <figure
            key={photo.src}
            className={`group relative ${tiles ? '' : 'break-inside-avoid'}`}
          >
            <button
              type="button"
              onClick={() => setActive(i)}
              className={`block w-full overflow-hidden cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-jgm-gold ${tiles ? 'aspect-[4/5]' : ''} ${dark ? 'bg-white/5' : 'bg-jgm-cream'}`}
              aria-label={`Enlarge photo: ${photo.title}`}
            >
              <Img
                photo={photo}
                sizes={tiles ? '(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw' : '(min-width: 1024px) 33vw, 50vw'}
                className={`${tiles ? 'h-full object-cover' : 'h-auto'} w-full block transition-opacity duration-300 group-hover:opacity-90`}
              />
            </button>
            <figcaption className="pt-2 text-left">
              <span className={`block text-sm leading-snug ${dark ? 'text-white/85' : 'text-jgm-navy'}`}>
                {numbered && (
                  <span className={`mr-1.5 font-semibold ${dark ? 'text-jgm-gold' : 'text-jgm-red'}`}>{i + 1}.</span>
                )}
                {photo.title}
              </span>
              {photo.caption && <span className={`hidden sm:block text-xs mt-0.5 ${dark ? 'text-white/50' : 'text-slate-500'}`}>{photo.caption}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
      <Lightbox photos={photos} index={active} onClose={() => setActive(null)} allowDownload={allowDownload} />
    </>
  );
}
