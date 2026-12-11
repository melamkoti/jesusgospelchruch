import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import SectionHeading from './SectionHeading';
import NewYear from '../assets/gallery/new-year-celebration.jpg';
import ChristmasStage from '../assets/gallery/christmas-stage.jpg';
import Pastor from '../assets/gallery/rev-peram-sundharao.jpg';
import Hut1 from '../assets/gallery/tabernacle-hut-1.jpg';
import Hut2 from '../assets/gallery/tabernacle-hut-2.jpg';
import FeastPoster from '../assets/gallery/parnasalala-panduga-2026.jpg';

const photos = [
  { url: FeastPoster, title: 'Parnasalala Panduga 2026', caption: 'పర్ణశాలల పండుగ · Nov 10–12, Akurajupalli, Machavaram' },
  { url: Hut1, title: 'Feast of Tabernacles', caption: 'Decorated prayer hut (పర్ణశాల)' },
  { url: NewYear, title: 'New Year Celebrations', caption: 'Bonfire night with Jesus Gospel Church' },
  { url: Pastor, title: 'Rev. Peram Sundharao', caption: 'Senior Pastor' },
  { url: ChristmasStage, title: 'Christmas & New Year', caption: 'Stage decorated for the celebration service' },
  { url: Hut2, title: 'Feast of Tabernacles', caption: 'Prayer hut beneath the cross' },
];

export default function PhotoGallery() {
  const [active, setActive] = useState<number | null>(null);

  const show = (step: number) =>
    setActive((i) => (i === null ? i : (i + step + photos.length) % photos.length));

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') show(1);
      if (e.key === 'ArrowLeft') show(-1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [active]);

  return (
    <section id="gallery" className="relative py-20 bg-jgm-navy overflow-hidden">
      <div className="absolute inset-0 globe-grid" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Moments" title="Our Church Gallery" light />

        {/* Masonry: every photo shown whole, no cropping */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [&>*]:mb-6">
          {photos.map((photo, index) => (
            <figure
              key={photo.url}
              onClick={() => setActive(index)}
              className="group relative break-inside-avoid cursor-zoom-in overflow-hidden rounded-3xl shadow-xl ring-1 ring-white/10 bg-white/5"
            >
              <img
                src={photo.url}
                alt={photo.title}
                loading="lazy"
                className="w-full h-auto block transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-4 right-4 h-10 w-10 grid place-items-center rounded-full bg-white/90 text-jgm-red opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="h-5 w-5" />
              </span>
              <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-jgm-navy/95 via-jgm-navy/60 to-transparent">
                <span className="block h-1 w-10 rounded-full bg-jgm-red mb-2 transition-all group-hover:w-20" />
                <p className="text-white font-serif text-lg font-bold">{photo.title}</p>
                <p className="text-jgm-sky text-sm">{photo.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActive(null)}
        >
          <button
            aria-label="Close"
            className="absolute top-5 right-5 h-12 w-12 grid place-items-center rounded-full bg-white/10 text-white hover:bg-jgm-red"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            aria-label="Previous photo"
            onClick={(e) => { e.stopPropagation(); show(-1); }}
            className="absolute left-3 sm:left-6 h-12 w-12 grid place-items-center rounded-full bg-white/10 text-white hover:bg-jgm-red"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>
          <figure className="max-w-5xl w-full text-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={photos[active].url}
              alt={photos[active].title}
              className="mx-auto max-h-[80vh] w-auto rounded-2xl shadow-2xl ring-4 ring-white/90"
            />
            <figcaption className="mt-4 text-white">
              <p className="font-serif text-xl font-bold">{photos[active].title}</p>
              <p className="text-jgm-sky text-sm">{photos[active].caption}</p>
              <p className="text-white/50 text-xs mt-1">{active + 1} / {photos.length}</p>
            </figcaption>
          </figure>
          <button
            aria-label="Next photo"
            onClick={(e) => { e.stopPropagation(); show(1); }}
            className="absolute right-3 sm:right-6 h-12 w-12 grid place-items-center rounded-full bg-white/10 text-white hover:bg-jgm-red"
          >
            <ChevronRight className="h-7 w-7" />
          </button>
        </div>
      )}
    </section>
  );
}
