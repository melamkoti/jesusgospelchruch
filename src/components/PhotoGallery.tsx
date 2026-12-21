import { useMemo, useState } from 'react';
import PhotoGrid from './PhotoGrid';
import { galleryCategories } from '../data/site';

const ALL = 'all';
const PAGE = 12;

/** Filterable gallery with "load more" paging. */
export default function PhotoGallery() {
  const [filter, setFilter] = useState(ALL);
  const [limit, setLimit] = useState(PAGE);

  const photos = useMemo(() => {
    if (filter !== ALL) return galleryCategories.find((c) => c.id === filter)?.photos ?? [];
    // "All": interleave categories so the first screen shows a bit of everything
    const lists = galleryCategories.map((c) => c.photos);
    const out = [];
    for (let i = 0; lists.some((l) => i < l.length); i++) for (const l of lists) if (l[i]) out.push(l[i]);
    return out;
  }, [filter]);

  const total = galleryCategories.reduce((n, c) => n + c.photos.length, 0);
  const tabs = [{ id: ALL, label: 'All', count: total }, ...galleryCategories.map((c) => ({ id: c.id, label: c.label, count: c.photos.length }))];

  return (
    <>
      <div className="-mx-4 px-4 mb-10 overflow-x-auto" role="toolbar" aria-label="Filter photos by category">
        <div className="flex sm:flex-wrap gap-x-6 gap-y-2 w-max sm:w-auto border-b border-white/15">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={filter === t.id}
              onClick={() => {
                setFilter(t.id);
                setLimit(PAGE);
              }}
              className={`-mb-px whitespace-nowrap border-b-2 py-2.5 text-sm font-semibold transition-colors ${
                filter === t.id ? 'border-jgm-gold text-white' : 'border-transparent text-white/60 hover:text-white'
              }`}
            >
              {t.label} <span className="ml-1 font-normal opacity-60">{t.count}</span>
            </button>
          ))}
        </div>
      </div>

      <PhotoGrid photos={photos.slice(0, limit)} dark />

      {photos.length > limit && (
        <div className="mt-10">
          <button
            type="button"
            onClick={() => setLimit((l) => l + PAGE)}
            className="btn-outline"
          >
            Load more photos ({photos.length - limit} more)
          </button>
        </div>
      )}
    </>
  );
}
