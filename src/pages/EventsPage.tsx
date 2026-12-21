import PageHeader, { type Crumb } from '../components/PageHeader';
import Section from '../components/Section';
import UpcomingMeetings from '../components/Events';
import PhotoGrid from '../components/PhotoGrid';
import VideoGrid from '../components/VideoGrid';
import { celebrationPhotos, newsPhotos, resources, milestones, worshipVideos, eventVideos, feastWorshipPhotos, semiChristmasPhotos, riverPhoto } from '../data/site';

const gospelMeetingPhotos = milestones.find((m) => m.id === 'outreach')!.photos.slice(1);
const feastPhotos = [celebrationPhotos[0], celebrationPhotos[3], celebrationPhotos[6], ...newsPhotos];
const christmasPhotos = [celebrationPhotos[1], celebrationPhotos[2], celebrationPhotos[4], celebrationPhotos[5]];
const vid = (name: string) => eventVideos.find((v) => v.src.includes(name))!;

export default function EventsPage({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <>
      <PageHeader
        title="Church Events & Gospel Meetings"
        te="కూటములు · పండుగలు"
        intro="Monthly prayer nights, gospel meetings, the Feast of Tabernacles and Christmas celebrations at Jesus Gospel Church."
        crumbs={crumbs}
      />

      <Section eyebrow="Every month" title="Upcoming prayer meetings" subtitle="Each branch holds a special all-night or fasting prayer on a fixed date every month.">
        <UpcomingMeetings />
      </Section>

      <Section id="gospel-meetings" tone="cream" narrow eyebrow="Outreach" title="Gospel meetings">
        <p className="mb-8 text-lg text-slate-700 leading-relaxed">
          Jesus Gospel Church organises open-air gospel meetings, with preaching, worship and prayer, so that people in
          the villages can hear the gospel of Jesus Christ. The photo below is from a gospel meeting at
          <a href="/branches/pinnelli/" className="prose-link font-semibold"> Pinnelli</a>, under the
          banner “యేసు క్రీస్తు అందరికి ప్రభువు” (Jesus Christ is Lord of all, Acts 10:36).
        </p>
        <PhotoGrid photos={gospelMeetingPhotos} layout="masonry" />
        <div className="mt-10">
          <VideoGrid videos={[vid('church-procession')]} />
        </div>
      </Section>

      <Section id="baptism" eyebrow="బాప్తిస్మము" title="Baptism" subtitle="“He that believeth and is baptized shall be saved.” Mark 16:16">
        <div className="grid md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] gap-6 items-start">
          <VideoGrid videos={[vid('baptism-at-the-river')]} />
          <PhotoGrid photos={[riverPhoto]} layout="tiles" />
        </div>
        <p className="mt-6 max-w-3xl text-lg text-slate-700 leading-relaxed">
          New believers are baptised in the river, with the church family gathered on the bank to pray and rejoice with
          them.
        </p>
      </Section>

      <Section id="feast-of-tabernacles" eyebrow="November" title="Feast of Tabernacles (పర్ణశాలల పండుగ)">
        <p className="mb-10 max-w-3xl text-lg text-slate-700 leading-relaxed">
          The church keeps a three-day Feast of Tabernacles at Machavaram. Believers worship and pray in
          decorated prayer huts (పర్ణశాలలు). The 2026 feast was held on 10–12 November at Akurajupalli, Machavaram, and
          earlier feasts were reported in local Telugu newspapers.
        </p>
        <PhotoGrid photos={feastPhotos} />

        <h3 className="mt-14 mb-6 font-serif text-2xl font-bold text-jgm-navy">Worship at the feast</h3>
        <PhotoGrid photos={feastWorshipPhotos} />
        <div className="mt-8 max-w-3xl">
          <VideoGrid videos={[vid('feast-of-tabernacles')]} />
        </div>
      </Section>

      <Section id="christmas" tone="dark" eyebrow="December" title="Christmas & New Year celebrations">
        <p className="-mt-4 mb-10 max-w-3xl text-white/70 leading-relaxed">
          Christmas programs, candlelight worship and New Year thanksgiving bring the whole church family together.
        </p>
        <PhotoGrid photos={christmasPhotos} dark />
        <div className="mt-10">
          <VideoGrid videos={[vid('christmas-night-worship'), worshipVideos[1], vid('night-worship-with-candles')]} dark />
        </div>

        <h3 className="mt-14 mb-2 font-serif text-2xl font-bold text-white">Semi-Christmas <span className="font-telugu text-lg font-normal text-jgm-gold">సెమి క్రిస్మస్</span></h3>
        <p className="mb-6 max-w-3xl text-white/70">Before Christmas the church honours its elders and gives gifts to the church family.</p>
        <PhotoGrid photos={semiChristmasPhotos} layout="tiles" dark />
      </Section>

      <Section id="calendar" tone="cream" eyebrow="Downloads" title="2027 Church Calendar & Song Book" subtitle="Tap to view, then use the download button to save to your phone.">
        <PhotoGrid photos={resources} layout="tiles" allowDownload />
      </Section>
    </>
  );
}
