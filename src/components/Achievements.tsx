import { useState } from 'react';
import { Images, ArrowRight } from 'lucide-react';
import Lightbox from './Lightbox';
import Img from './Img';
import { milestones, type Photo } from '../data/site';

/** Milestone cards; tapping one opens its photos. */
export default function Achievements({ limit }: { limit?: number }) {
  const [viewer, setViewer] = useState<{ photos: Photo[]; index: number } | null>(null);
  const list = limit ? milestones.slice(0, limit) : milestones;

  return (
    <>
      <div className="m-carousel grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {list.map((m) => (
          <article key={m.id} className="group bg-white border border-jgm-rule rounded-[4px] overflow-hidden flex flex-col">
            <button
              type="button"
              onClick={() => setViewer({ photos: m.photos, index: 0 })}
              aria-label={`View ${m.photos.length} photo${m.photos.length > 1 ? 's' : ''}: ${m.title}`}
              className="relative h-52 overflow-hidden bg-slate-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-jgm-sky"
            >
              <Img
                photo={m.photos[0]}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="h-full w-full object-cover object-top transition-opacity duration-300 group-hover:opacity-90"
              />
              
              {m.photos.length > 1 && (
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-[3px] bg-black/60 px-2 py-0.5 text-xs font-semibold text-white">
                  <Images className="h-3.5 w-3.5" aria-hidden="true" /> {m.photos.length}
                </span>
              )}
            </button>
            <div className="p-5 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-jgm-red mb-1.5">{m.date}</p>
              <h3 className="font-serif text-lg font-bold leading-snug text-jgm-navy">{m.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{m.body}</p>
            </div>
          </article>
        ))}
      </div>
      {limit && limit < milestones.length && (
        <p className="mt-8">
          <a href="/bishop-peram-sundara-rao/" className="btn-primary">
            Bishop’s profile & all achievements <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </p>
      )}
      <Lightbox photos={viewer?.photos ?? []} index={viewer ? viewer.index : null} onClose={() => setViewer(null)} />
    </>
  );
}
