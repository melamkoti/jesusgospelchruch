import type { Video } from '../data/site';

/** Videos load nothing until played (preload="none") and show a poster frame, so they don't slow the page. */
export default function VideoGrid({ videos, dark }: { videos: Video[]; dark?: boolean }) {
  return (
    <div className={`grid gap-x-6 gap-y-8 ${videos.length >= 3 ? 'm-carousel sm:grid-cols-2 lg:grid-cols-3' : videos.length === 2 ? 'sm:grid-cols-2' : ''}`}>
      {videos.map((v) => (
        <figure key={v.src} className="overflow-hidden">
          <video
            src={v.src}
            poster={v.poster}
            controls
            playsInline
            preload="none"
            width={v.width}
            height={v.height}
            className={`w-full bg-black object-contain ${v.height > v.width ? 'aspect-[3/4]' : 'aspect-video'}`}
          />
          <figcaption className={`pt-2 ${dark ? 'text-white' : 'text-jgm-navy'}`}>
            <span className="block text-sm font-semibold">{v.title}</span>
            <span className={`block text-sm ${dark ? 'text-white/55' : 'text-slate-500'}`}>{v.description}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
