import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, X } from 'lucide-react';
import { altOf, type Photo } from '../data/site';
import { largeSrc } from '../lib/images';

type Props = {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  allowDownload?: boolean;
};

/** Full-screen photo viewer: arrows, keyboard (← → Esc) and swipe on phones. */
export default function Lightbox({ photos, index, onClose, allowDownload }: Props) {
  const [current, setCurrent] = useState(index ?? 0);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    if (index !== null) setCurrent(index);
  }, [index]);

  const open = index !== null;
  const count = photos.length;
  const step = (n: number) => setCurrent((i) => (i + n + count) % count);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, count]);

  if (!open || count === 0) return null;
  const photo = photos[current];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      className="fixed inset-0 z-[70] bg-black/95 flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="absolute top-4 right-4 flex gap-2" onClick={(e) => e.stopPropagation()}>
        {allowDownload && (
          <a
            href={photo.src}
            download
            aria-label="Download"
            className="h-11 w-11 grid place-items-center rounded-[3px] bg-white/10 text-white hover:bg-white/25"
          >
            <Download className="h-5 w-5" />
          </a>
        )}
        <button
          aria-label="Close"
          onClick={onClose}
          className="h-11 w-11 grid place-items-center rounded-[3px] bg-white/10 text-white hover:bg-white/25"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      {count > 1 && (
        <button
          aria-label="Previous photo"
          onClick={(e) => {
            e.stopPropagation();
            step(-1);
          }}
          className="hidden sm:grid absolute left-4 h-12 w-12 place-items-center rounded-[3px] bg-white/10 text-white hover:bg-white/25"
        >
          <ChevronLeft className="h-7 w-7" />
        </button>
      )}

      <figure className="max-w-6xl w-full text-center" onClick={(e) => e.stopPropagation()}>
        <img
          key={photo.src}
          src={largeSrc(photo.src)}
          alt={altOf(photo)}
          className="mx-auto max-h-[78vh] w-auto "
        />
        <figcaption className="mt-4 text-white">
          <p className="font-serif text-lg sm:text-xl font-bold">{photo.title}</p>
          {photo.caption && <p className="text-white/60 text-sm">{photo.caption}</p>}
          {count > 1 && (
            <p className="text-white/50 text-xs mt-1">
              {current + 1} / {count}
              <span className="sm:hidden"> · swipe to browse</span>
            </p>
          )}
        </figcaption>
      </figure>

      {count > 1 && (
        <button
          aria-label="Next photo"
          onClick={(e) => {
            e.stopPropagation();
            step(1);
          }}
          className="hidden sm:grid absolute right-4 h-12 w-12 place-items-center rounded-[3px] bg-white/10 text-white hover:bg-white/25"
        >
          <ChevronRight className="h-7 w-7" />
        </button>
      )}
    </div>
  );
}
