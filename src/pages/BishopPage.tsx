import { Phone, MessageCircle, Award, BookOpen, Users, Church } from 'lucide-react';
import PageHeader, { type Crumb } from '../components/PageHeader';
import Section from '../components/Section';
import PhotoGrid from '../components/PhotoGrid';
import Img from '../components/Img';
import { bishopPortrait, associatePastor, milestones, contact, tel, branches, branchUrl, familyPhotos } from '../data/site';

const roles = [
  { icon: Church, label: 'Senior Pastor', detail: 'Jesus Gospel Church, Machavaram and branches' },
  { icon: Award, label: 'Bishop', detail: 'Consecrated 04 December 2023, Global Evangelical Mission Council' },
  { icon: Users, label: 'AP State Vice President', detail: 'Andhra Pradesh United Pastor’s Fellowship' },
  { icon: BookOpen, label: 'B.Th & Dip CS', detail: 'Bachelor of Theology and Diploma of Christian Studies (2024)' },
];

export default function BishopPage({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <>
      <PageHeader
        title="Bishop Peram Sundara Rao"
        te="బిషప్. పేరం సుందరరావు గారు"
        intro="Senior Pastor of Jesus Gospel Church and leader of Jesus Gospel Ministries, Machavaram, Andhra Pradesh."
        crumbs={crumbs}
      />

      <Section>
        <div className="grid lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-12 items-start">
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute inset-x-4 bottom-0 top-14 sm:top-20 bg-jgm-cream border border-jgm-rule" aria-hidden="true" />
            <Img photo={bishopPortrait} sizes="380px" priority className="relative mx-auto h-[22rem] sm:h-[34rem] w-auto" />
          </div>

          <div>
            <h2 className="section-title">Pastor profile</h2>
            <div className="mt-5 space-y-4 text-lg text-slate-700 leading-relaxed">
              <p>
                Bishop Peram Sundara Rao is the Senior Pastor of Jesus Gospel Church and leads Jesus Gospel Ministries from
                Machavaram in Palnadu District, Andhra Pradesh. He shepherds five congregations: {' '}
                {branches.map((b, i) => (
                  <span key={b.slug}>
                    <a href={branchUrl(b)} className="prose-link font-semibold">
                      {b.place}
                    </a>
                    {i < branches.length - 2 ? ', ' : i === branches.length - 2 ? ' and ' : ''}
                  </span>
                ))}
                .
              </p>
              <p>
                He was consecrated as a Bishop on 4 December 2023 by the Global Evangelical Mission Council, in
                collaboration with Good News Global Mission. In November 2024 he completed the Diploma of Christian Studies
                at Church of the Cross Theological College and received the Bachelor of Theology from Daniel Blessing
                International Bible College, Piduguralla.
              </p>
              <p>
                Beyond his own congregations he serves as AP State Vice President of the Andhra Pradesh United Pastor’s
                Fellowship, and has been honoured by the Andhra Pradesh Bishops Council in Palnadu District.
              </p>
            </div>

            <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 border-t border-jgm-rule">
              {roles.map(({ icon: Icon, label, detail }) => (
                <li key={label} className="flex items-start gap-3 border-b border-jgm-rule py-3">
                  <Icon className="h-4 w-4 text-jgm-red mt-1.5 shrink-0" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold text-jgm-navy">{label}</span>
                    <span className="block text-sm text-slate-600">{detail}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              {contact.phones.map((p) => (
                <a key={p} href={tel(p)} className="inline-flex items-center gap-2 rounded-[3px] border border-jgm-navy/30 px-4 py-2.5 font-semibold text-jgm-navy hover:border-jgm-navy">
                  <Phone className="h-5 w-5" aria-hidden="true" /> {p}
                </a>
              ))}
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[3px] bg-[#1a8d4a] px-4 py-2.5 font-semibold text-white hover:bg-[#12703a]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp for prayer
              </a>
            </div>
          </div>
        </div>
      </Section>

      <Section id="achievements" tone="cream" eyebrow="By God's Grace" title="Ordination, Studies & Achievements" subtitle="Each milestone with its certificate and photographs. Tap a photo to enlarge it.">
        <ol className="relative space-y-14 before:absolute before:left-4 before:top-2 before:bottom-2 before:w-px before:bg-jgm-navy/20 sm:before:left-6">
          {milestones.map((m) => (
            <li key={m.id} id={m.id} className="relative pl-12 sm:pl-16">
              <span className="absolute left-[11px] sm:left-[19px] top-1.5 h-3 w-3 rotate-45 bg-jgm-red ring-4 ring-jgm-cream" aria-hidden="true" />
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-jgm-red">{m.date}</p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-jgm-navy">{m.title}</h3>
              <p className="mt-2 max-w-3xl text-slate-700">{m.body}</p>
              <div className="mt-5">
                <PhotoGrid photos={m.photos} layout="tiles" />
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="family" eyebrow="కుటుంబం" title="The bishop’s family" subtitle="Tap a photo to enlarge it.">
        <PhotoGrid photos={familyPhotos} />
      </Section>

      <Section narrow>
        <div className="flex flex-col sm:flex-row items-center gap-6 border-y border-jgm-rule py-8">
          <div className="h-28 w-28 shrink-0">
            <Img photo={associatePastor} alt="Rev. Peram Mery, Associate Pastor of Jesus Gospel Church" sizes="112px" className="h-full w-full rounded-full object-cover object-top" />
          </div>
          <div>
            <h2 className="font-serif text-2xl font-bold text-jgm-navy">Rev. Peram Mery</h2>
            <p className="text-slate-500">Associate Pastor</p>
            <p className="mt-2 text-slate-700">
              Rev. Peram Mery serves alongside the bishop as Associate Pastor of Jesus Gospel Church. She received the
              Bachelor of Theology from Daniel Blessing International Bible College on 20 November 2024.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
