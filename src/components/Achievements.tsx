import { useState } from 'react';
import { Images } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Lightbox from './Lightbox';
import { milestones, type Photo } from '../data/site';

export default function Achievements() {
  const [viewer, setViewer] = useState<{ photos: Photo[]; index: number } | null>(null);

  return (
    <section id="achievements" className="relative py-20 bg-jgm-cream overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="By God's Grace"
          title="Ministry Milestones"
          subtitle="Bishop Peram Sundara Rao's ordination, theological studies and service. Tap any card to see the photos."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {milestones.map((m) => (
            <button
              key={m.title}
              type="button"
              onClick={() => setViewer({ photos: m.photos, index: 0 })}
              className="group text-left bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all flex flex-col focus:outline-none focus-visible:ring-4 focus-visible:ring-jgm-sky"
            >
              <div className="relative h-52 overflow-hidden bg-slate-100">
                <img
                  src={m.cover.thumb}
                  alt={m.cover.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
                <span className={`absolute top-3 left-3 rounded-full ${m.accent} px-3 py-1 text-xs font-bold text-white shadow`}>
                  {m.date}
                </span>
                {m.photos.length > 1 && (
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white">
                    <Images className="h-3.5 w-3.5" /> {m.photos.length}
                  </span>
                )}
              </div>
              <div className="p-5 flex-1">
                <span className={`block h-1 w-10 rounded-full ${m.accent} mb-3 transition-all group-hover:w-16`} />
                <h3 className="font-serif text-lg font-bold text-jgm-navy group-hover:text-jgm-red transition-colors">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{m.body}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Lightbox photos={viewer?.photos ?? []} index={viewer ? viewer.index : null} onClose={() => setViewer(null)} />
    </section>
  );
}
