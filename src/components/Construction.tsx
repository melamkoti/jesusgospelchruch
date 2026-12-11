import { useState } from 'react';
import { Hammer, HeartHandshake, PlayCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Lightbox from './Lightbox';
import { constructionPhotos, constructionVideos } from '../data/site';

const PREVIEW = 8;

export default function Construction() {
  const [active, setActive] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? constructionPhotos : constructionPhotos.slice(0, PREVIEW);

  return (
    <section id="construction" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Church Construction"
          title="Building God's House"
          subtitle="Work on the new church building is under way. Here is the roof slab going up, one step at a time."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {visible.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setActive(i)}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100 shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-jgm-sky"
            >
              <img
                src={photo.thumb}
                alt={photo.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-left text-sm font-semibold text-white">
                <span className="mr-1.5 inline-grid h-6 w-6 place-items-center rounded-full bg-jgm-gold text-xs text-jgm-navy">
                  {i + 1}
                </span>
                {photo.title}
              </span>
            </button>
          ))}
        </div>

        {constructionPhotos.length > PREVIEW && (
          <div className="text-center mt-6">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="rounded-full border-2 border-jgm-navy px-6 py-2 font-semibold text-jgm-navy hover:bg-jgm-navy hover:text-white transition-colors"
            >
              {showAll ? 'Show fewer photos' : `Show all ${constructionPhotos.length} photos`}
            </button>
          </div>
        )}

        <h3 className="mt-14 mb-5 flex items-center gap-2 font-serif text-2xl font-bold text-jgm-navy">
          <PlayCircle className="h-6 w-6 text-jgm-red" /> Construction videos
        </h3>
        <div className="grid sm:grid-cols-3 gap-5">
          {constructionVideos.map((v) => (
            <figure key={v.src} className="rounded-2xl overflow-hidden bg-black shadow-lg">
              <video src={`${v.src}#t=0.1`} controls playsInline preload="metadata" className="w-full aspect-[9/16] sm:aspect-[3/4] object-contain bg-black" />
              <figcaption className="bg-jgm-navy px-4 py-2 text-sm text-white">{v.title}</figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 flex flex-col md:flex-row items-center gap-6 rounded-3xl bg-gradient-to-r from-jgm-navy to-jgm-blue p-8 text-white shadow-xl">
          <Hammer className="h-14 w-14 shrink-0 text-jgm-gold" />
          <div className="flex-1 text-center md:text-left">
            <h3 className="font-serif text-2xl font-bold">Be a part of the building work</h3>
            <p className="mt-1 text-white/80">
              “Except the LORD build the house, they labour in vain that build it.” Psalm 127:1. Your
              prayers and offerings help complete the church.
            </p>
          </div>
          <a href="#support" className="btn-primary shrink-0">
            <HeartHandshake className="h-5 w-5" /> Give to the Building Fund
          </a>
        </div>
      </div>

      <Lightbox photos={visible} index={active} onClose={() => setActive(null)} />
    </section>
  );
}
