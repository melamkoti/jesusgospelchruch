import Hero from '../components/Hero';
import BishopIntro from '../components/BishopIntro';
import BranchCards from '../components/Branches';
import UpcomingMeetings from '../components/Events';
import Achievements from '../components/Achievements';
import PhotoGrid from '../components/PhotoGrid';
import Support from '../components/Support';
import Section, { MoreLink } from '../components/Section';
import { worshipPhotos, celebrationPhotos, galleryCategories, constructionPhotos, feastWorshipPhotos } from '../data/site';

const galleryTeaser = [
  feastWorshipPhotos[1], // the hero already shows worshipPhotos[0]
  celebrationPhotos[0],
  galleryCategories[2].photos[1],
  worshipPhotos[2],
  celebrationPhotos[1],
  galleryCategories[3].photos[1],
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <Section id="about" narrow>
        <div>
          <h2 className="section-title">Welcome to Jesus Gospel Ministries</h2>
          <p className="mt-5 text-lg text-slate-700 leading-relaxed first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-jgm-red">
            Jesus Gospel Ministries, known in the villages as <span className="font-telugu">జీసస్ గాస్పెల్ చర్చ్</span> (Jesus
            Gospel Church), is a Christian gospel ministry in Andhra Pradesh, India. From our main church in Machavaram we
            gather Telugu-speaking believers for Sunday worship services, weekly prayer and fasting meetings and monthly
            all-night prayer at five churches across Palnadu District.
          </p>
          <MoreLink href="/about/">About our ministry, mission & vision</MoreLink>
        </div>
      </Section>

      <BishopIntro />

      <Section id="branches" tone="cream" eyebrow="Visit Us" title="Our Churches in Palnadu District" subtitle="Sunday worship services and prayer meetings at five Jesus Gospel Church branches. Choose a church to see its full timetable.">
        <BranchCards />
        <MoreLink href="/service-timings/">See all worship & prayer timings</MoreLink>
      </Section>

      <Section id="events" eyebrow="Gatherings" title="Upcoming Prayer Meetings" subtitle="Every month, each branch holds a special prayer night or fasting prayer.">
        <UpcomingMeetings />
        <MoreLink href="/events/">Events, gospel meetings & 2027 calendar</MoreLink>
      </Section>

      <Section id="achievements" tone="cream" eyebrow="By God's Grace" title="Ministry Milestones" subtitle="Bishop Peram Sundara Rao’s ordination, theological studies and service.">
        <Achievements limit={4} />
      </Section>

      <Section id="gallery" tone="dark" eyebrow="Moments" title="Our Church Gallery">
        <PhotoGrid photos={galleryTeaser} dark />
        <MoreLink href="/gallery/" light>
          Open the photo gallery & videos
        </MoreLink>
      </Section>

      <Section id="construction" eyebrow="Church Construction" title="Building God's House" subtitle="Work on the new church building is under way.">
        <PhotoGrid photos={constructionPhotos.slice(0, 4)} layout="tiles" numbered />
        <MoreLink href="/church-construction/">Construction updates & videos</MoreLink>
      </Section>

      <Support />
    </>
  );
}
