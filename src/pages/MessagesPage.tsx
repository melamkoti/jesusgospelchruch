import PageHeader, { type Crumb } from '../components/PageHeader';
import Section from '../components/Section';
import VideoGrid from '../components/VideoGrid';
import Img from '../components/Img';
import { scriptures, worshipVideos, churchBanner } from '../data/site';

export default function MessagesPage({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <>
      <PageHeader
        title="Bible Messages & Scripture"
        te="దేవుని వాక్యము"
        intro="The Bible verses Jesus Gospel Church preaches and shares on its banners, calendars and Sunday scripture placards, in Telugu and English."
        crumbs={crumbs}
      />

      <Section narrow>
        <Img photo={churchBanner} sizes="(min-width: 896px) 832px, 100vw" className="w-full h-auto" />
        <p className="mt-8 text-lg text-slate-700 leading-relaxed">
          At the centre of our preaching is the gospel of Jesus Christ and the promise of నిత్యజీవము, eternal life. These
          are the scriptures you will see and hear at Jesus Gospel Church. Telugu text is quoted as printed on our banner,
          calendars and placards; the English is from the King James Version.
        </p>
      </Section>

      <Section tone="cream" narrow eyebrow="Scripture" title="Verses we share">
        <div className="divide-y divide-jgm-rule border-y border-jgm-rule">
          {scriptures.map((s) => (
            <figure key={s.ref} className="py-7 sm:pl-6 sm:border-l-2 sm:border-jgm-red sm:my-0">
              <blockquote>
                {s.te && <p className="font-telugu text-xl text-jgm-navy leading-relaxed" lang="te">{s.te}</p>}
                <p className={`font-serif italic text-slate-700 ${s.te ? 'mt-2 text-lg' : 'text-xl'}`}>“{s.en}”</p>
              </blockquote>
              <figcaption className="mt-3 text-sm">
                <cite className="not-italic font-bold text-jgm-red">{s.ref}</cite>
                <span className="text-slate-500"> · {s.source}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section eyebrow="Listen" title="From our worship services">
        <VideoGrid videos={worshipVideos} />
        <p className="mt-8 text-slate-600">
          More messages and sermon recordings will be shared here. To receive prayer, call or WhatsApp{' '}
          <a href="tel:+919866237573" className="font-semibold text-jgm-red">+91 98662 37573</a>.
        </p>
      </Section>
    </>
  );
}
