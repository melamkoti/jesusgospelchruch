import { BookOpen, Flame, HandHeart, Moon, Music, Sparkles, Tent, Users, Megaphone } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Section, { MoreLink } from '../components/Section';
import PhotoGrid from '../components/PhotoGrid';
import Img from '../components/Img';
import { branches, branchUrl, worshipPhotos, logo, bishopPortrait } from '../data/site';

const churchLife = [
  { icon: Music, title: 'Sunday worship services', text: 'Every Sunday each branch gathers for ఆరాధన: praise, prayer and the preaching of God’s Word in Telugu.', href: '/service-timings/' },
  { icon: HandHeart, title: 'Intercessory prayer', text: 'Mid-week విజ్ఞాపన ప్రార్థన meetings at Machavaram, Kothapalem and Piduguralla.', href: '/service-timings/' },
  { icon: Flame, title: 'Fasting prayer', text: 'Weekly ఉపవాస ప్రార్థన at every branch, and a monthly fasting prayer at Piduguralla.', href: '/service-timings/' },
  { icon: Moon, title: 'All-night prayer', text: 'Each month the branches take turns holding a సంపూర్ణ రాత్రి ప్రార్థన, praying through the night.', href: '/events/' },
  { icon: Users, title: 'Women & youth fellowship', text: 'A weekly women’s fellowship (స్త్రీల సమాజం) and an active youth fellowship.', href: '/gallery/' },
  { icon: BookOpen, title: 'Pastors’ fellowship', text: 'Seminars and fellowship meetings that encourage pastors and church workers in ministry.', href: '/gallery/' },
  { icon: Tent, title: 'Feast of Tabernacles', text: 'A three-day పర్ణశాలల పండుగ of worship in decorated prayer huts at Machavaram.', href: '/events/' },
  { icon: Sparkles, title: 'Christmas & New Year', text: 'Christmas programs, candlelight worship and New Year thanksgiving with the whole church family.', href: '/events/' },
  { icon: Megaphone, title: 'Gospel meetings & outreach', text: 'Open-air gospel meetings in the villages, and speaking at programs for rural youth.', href: '/events/#gospel-meetings' },
];

export default function AboutPage({ crumbs }: { crumbs: { name: string; path: string }[] }) {
  return (
    <>
      <PageHeader
        title="About Jesus Gospel Ministries"
        te="జీసస్ గాస్పెల్ చర్చ్"
        intro="A Telugu Christian gospel ministry with five churches in Palnadu District, Andhra Pradesh, led by Bishop Peram Sundara Rao."
        crumbs={crumbs}
      />

      <Section narrow>
        <div className="grid md:grid-cols-[1fr_200px] gap-10 items-start">
          <div className="space-y-5 text-lg text-slate-700 leading-relaxed">
            <h2 className="section-title">Who we are</h2>
            <p>
              Jesus Gospel Ministries is a Christian ministry based in Machavaram, Palnadu District, Andhra Pradesh. Its
              churches are known locally as <strong>Jesus Gospel Church</strong> (<span className="font-telugu">జీసస్ గాస్పెల్ చర్చ్</span>),
              and its worship, preaching and prayer meetings are held in Telugu.
            </p>
            <p>
              The ministry is led by <a href="/bishop-peram-sundara-rao/" className="prose-link font-semibold">Bishop Peram Sundara Rao</a>,
              Senior Pastor, together with Rev. Peram Mery, Associate Pastor. Both completed the Bachelor of Theology in
              2024, and the bishop was consecrated in December 2023.
            </p>
            <p>Today the ministry gathers believers at five churches:</p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {branches.map((b) => (
                <li key={b.slug}>
                  <a href={branchUrl(b)} className="flex items-baseline gap-2 border-b border-jgm-rule py-2 font-semibold text-jgm-navy hover:text-jgm-red">
                    Jesus Gospel Church, {b.place}
                    <span className="font-telugu text-sm font-normal text-slate-500">{b.te}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <Img photo={logo} alt="Jesus Gospel Ministries logo with a globe and the letters JGM" sizes="200px" className="mx-auto w-44 h-44 rounded-full" />
        </div>
      </Section>

      <Section id="mission-vision" tone="cream" eyebrow="Why we exist" title="Our Mission and Vision" narrow>
        <div className="grid md:grid-cols-2 gap-10">
          <article className="border-t-2 border-jgm-navy pt-5">
            <h3 className="font-serif text-2xl font-bold text-jgm-navy">Our mission</h3>
            <p className="mt-3 text-slate-700 leading-relaxed">
              To preach the gospel of Jesus Christ, as He commanded: “Go ye into all the world, and preach the gospel to
              every creature” (Mark 16:15). Our logo carries a globe for this reason: we want to take the gospel from our
              villages to every nation.
            </p>
          </article>
          <article className="border-t-2 border-jgm-navy pt-5">
            <h3 className="font-serif text-2xl font-bold text-jgm-navy">Our vision</h3>
            <p className="mt-3 text-slate-700 leading-relaxed">
              Our watchword is <span className="font-telugu font-semibold">నిత్యజీవము</span>, eternal life: “whosoever
              believeth in him should not perish, but have everlasting life” (John 3:16). We long for every family we reach
              to know this life in Christ and to grow in a praying, worshipping church family.
            </p>
          </article>
        </div>
      </Section>

      <Section eyebrow="Church life" title="How we worship and serve" subtitle="What happens week by week across Jesus Gospel Church.">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 border-t border-jgm-rule">
          {churchLife.map(({ icon: Icon, title, text, href }) => (
            <a key={title} href={href} className="group flex gap-4 border-b border-jgm-rule py-5">
              <Icon className="h-5 w-5 shrink-0 mt-1 text-jgm-red" aria-hidden="true" />
              <span>
                <span className="block font-serif text-lg font-bold text-jgm-navy group-hover:text-jgm-red">{title}</span>
                <span className="mt-1 block text-sm text-slate-600">{text}</span>
              </span>
            </a>
          ))}
        </div>
      </Section>

      <Section tone="dark" eyebrow="Worship" title="Sunday worship at Jesus Gospel Church">
        <PhotoGrid photos={worshipPhotos} dark />
      </Section>

      <Section narrow>
        <div className="flex flex-col sm:flex-row items-center gap-8 border-y border-jgm-rule py-8">
          <Img photo={bishopPortrait} sizes="120px" className="h-48 w-auto" />
          <div>
            <h2 className="font-serif text-2xl font-bold text-jgm-navy">Our leadership</h2>
            <p className="mt-2 text-slate-700">
              Bishop Peram Sundara Rao shepherds the ministry and serves as AP State Vice President of the Andhra Pradesh
              United Pastor’s Fellowship. Read about his ordination, theological studies and service.
            </p>
            <MoreLink href="/bishop-peram-sundara-rao/">Bishop’s profile & achievements</MoreLink>
          </div>
        </div>
      </Section>
    </>
  );
}
