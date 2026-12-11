import { useMemo, useState } from 'react';
import { PlayCircle, ZoomIn } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Lightbox from './Lightbox';
import { galleryCategories, otherVideos } from '../data/site';

const ALL = 'all';
const PAGE = 12;

export default function PhotoGallery() {
  const [filter, setFilter] = useState(ALL);
  const [limit, setLimit] = useState(PAGE);
  const [active, setActive] = useState<number | null>(null);

  const photos = useMemo(() => {
    if (filter !== ALL) return galleryCategories.find((c) => c.id === filter)?.photos ?? [];
    // "All": interleave categories so the first screen shows a bit of everything
    const lists = galleryCategories.map((c) => c.photos);
    const out = [];
    for (let i = 0; lists.some((l) => i < l.length); i++) for (const l of lists) if (l[i]) out.push(l[i]);
    return out;
  }, [filter]);

  const visible = photos.slice(0, limit);
  const tabs = [{ id: ALL, label: 'All', count: photos.length }, ...galleryCategories.map((c) => ({ id: c.id, label: c.label, count: c.photos.length }))];

  return (
    <section id="gallery" className="relative py-20 bg-jgm-navy overflow-hidden">
      <div className="absolute inset-0 globe-grid" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Moments" title="Our Church Gallery" light />

        {/* Category filter: scrolls sideways on phones */}
        <div className="-mx-4 px-4 mb-10 overflow-x-auto">
          <div className="flex sm:flex-wrap sm:justify-center gap-2 w-max sm:w-auto mx-auto">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setFilter(t.id);
                  setLimit(PAGE);
                }}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  filter === t.id ? 'bg-jgm-red text-white shadow-lg' : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {t.label}
                {t.id !== ALL && <span className="ml-1.5 opacity-60">{t.count}</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry: every photo shown whole, no cropping */}
        <div className="columns-2 lg:columns-3 gap-3 sm:gap-6 [&>*]:mb-3 sm:[&>*]:mb-6">
          {visible.map((photo, index) => (
            <figure
              key={photo.src}
              onClick={() => setActive(index)}
              className="group relative break-inside-avoid cursor-zoom-in overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl ring-1 ring-white/10 bg-white/5"
            >
              <img
                src={photo.thumb}
                alt={photo.title}
                loading="lazy"
                className="w-full h-auto block transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-3 right-3 h-9 w-9 hidden sm:grid place-items-center rounded-full bg-white/90 text-jgm-red opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="h-5 w-5" />
              </span>
              <figcaption className="absolute inset-x-0 bottom-0 p-3 sm:p-5 bg-gradient-to-t from-jgm-navy/95 via-jgm-navy/60 to-transparent">
                <span className="hidden sm:block h-1 w-10 rounded-full bg-jgm-red mb-2 transition-all group-hover:w-20" />
                <p className="text-white font-serif text-sm sm:text-lg font-bold leading-tight">{photo.title}</p>
                {photo.caption && <p className="hidden sm:block text-jgm-sky text-sm">{photo.caption}</p>}
              </figcaption>
            </figure>
          ))}
        </div>

        {photos.length > limit && (
          <div className="text-center mt-8">
            <button
              type="button"
              onClick={() => setLimit((l) => l + PAGE)}
              className="rounded-full border-2 border-white/70 px-6 py-2.5 font-semibold text-white hover:bg-white hover:text-jgm-navy transition-colors"
            >
              Load more photos ({photos.length - limit} more)
            </button>
          </div>
        )}

        <h3 className="mt-16 mb-5 flex items-center gap-2 font-serif text-2xl font-bold text-white">
          <PlayCircle className="h-6 w-6 text-jgm-red" /> Videos
        </h3>
        <div className="grid sm:grid-cols-2 gap-6">
          {otherVideos.map((v) => (
            <figure key={v.src} className="rounded-2xl overflow-hidden bg-black shadow-xl ring-1 ring-white/10">
              <video src={`${v.src}#t=0.1`} controls playsInline preload="metadata" className="w-full aspect-video object-contain bg-black" />
              <figcaption className="px-4 py-2 text-sm text-white/90 bg-white/5">{v.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <Lightbox photos={photos} index={active} onClose={() => setActive(null)} />
    </section>
  );
}
