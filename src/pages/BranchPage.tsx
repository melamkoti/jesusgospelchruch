import { MapPin, Navigation, Phone, MessageCircle } from 'lucide-react';
import PageHeader, { type Crumb } from '../components/PageHeader';
import Section from '../components/Section';
import PhotoGrid from '../components/PhotoGrid';
import MeetingTable from '../components/MeetingTable';
import { branches, branchUrl, contact, tel, worshipPhotos, type Branch } from '../data/site';
import { mapsEmbed, mapsLink } from '../seo/schema';

export default function BranchPage({ branch: b, crumbs }: { branch: Branch; crumbs: Crumb[] }) {
  const sunday = b.meetings[0];
  const others = branches.filter((x) => x.slug !== b.slug);
  const hasOwnPhotos = b.photos.length > 0;

  return (
    <>
      <PageHeader
        title={`Jesus Gospel Church, ${b.place}`}
        te={`జీసస్ గాస్పెల్ చర్చ్, ${b.te}`}
        intro={`${b.tag === 'Main Church' ? 'The main church of Jesus Gospel Ministries' : 'A branch of Jesus Gospel Ministries'} in ${b.place}, Andhra Pradesh. Sunday worship ${sunday.time}.`}
        crumbs={crumbs}
      />

      <Section>
        <div className="grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-12 items-start">
          <div>
            <h2 className="section-title">About the church in {b.place}</h2>
            <div className="mt-5 space-y-4 text-lg text-slate-700 leading-relaxed">
              {b.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <h2 className="section-title mt-12 mb-6">Worship & prayer timings in {b.place}</h2>
            <MeetingTable meetings={b.meetings} />
            <p className="mt-3 text-sm text-slate-500">
              Timings as published by the church. To confirm a meeting, please call {contact.phones[0]}.
            </p>
          </div>

          <aside className="lg:sticky lg:top-28 space-y-6" aria-label={`Address and contact for ${b.place}`}>
            <div className={`${b.color} rounded-[4px] p-6 text-white`}>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/70">Sunday worship · {sunday.te}</p>
              <p className="mt-2 text-3xl font-serif font-bold">Sunday, {sunday.time}</p>
            </div>

            <div className="rounded-[4px] border border-jgm-rule bg-white p-6">
              <h2 className="font-serif text-xl font-bold text-jgm-navy">Address</h2>
              <address className="not-italic mt-3 flex items-start gap-2 text-slate-700">
                <MapPin className="h-5 w-5 text-jgm-red mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  Jesus Gospel Church
                  <br />
                  {b.address}
                  <br />
                  {b.place}
                  {b.postalCode ? ` – ${b.postalCode}` : ''}, Andhra Pradesh, India
                </span>
              </address>
              <div className="mt-4 aspect-[4/3] overflow-hidden bg-jgm-cream">
                <iframe
                  title={`Map: Jesus Gospel Church, ${b.place}`}
                  src={mapsEmbed(b)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
              <a
                href={mapsLink(b)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 rounded-[3px] border border-jgm-navy/30 py-2.5 font-semibold text-jgm-navy hover:border-jgm-navy"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" /> Get directions in Google Maps
              </a>

              <h2 className="mt-6 font-serif text-xl font-bold text-jgm-navy">Contact</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {contact.phones.map((p) => (
                  <a key={p} href={tel(p)} className="inline-flex items-center gap-2 rounded-[3px] border border-jgm-navy/30 px-3 py-2 text-sm font-semibold text-jgm-navy hover:border-jgm-navy">
                    <Phone className="h-4 w-4" aria-hidden="true" /> {p}
                  </a>
                ))}
                <a
                  href={`https://wa.me/${contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[3px] bg-[#1a8d4a] px-3 py-2 text-sm font-semibold text-white hover:bg-[#12703a]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="dark" eyebrow="Photos" title={hasOwnPhotos ? `Jesus Gospel Church, ${b.place} in pictures` : 'Worship across Jesus Gospel Church'}>
        {!hasOwnPhotos && (
          <p className="-mt-4 mb-8 max-w-2xl text-white/70">
            Photos from this branch will be added soon. Here is a glimpse of Sunday worship across our churches.
          </p>
        )}
        <PhotoGrid photos={hasOwnPhotos ? b.photos : worshipPhotos.slice(0, 3)} dark />
      </Section>

      <Section tone="cream" eyebrow="Nearby" title="Our other churches">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {others.map((o) => (
            <li key={o.slug}>
              <a href={branchUrl(o)} className="group block border-t-2 border-jgm-navy pt-3">
                <span className="block font-serif text-xl font-bold text-jgm-navy group-hover:text-jgm-red">Church in {o.place}</span>
                <span className="block font-telugu text-slate-500">{o.te}</span>
                <span className="mt-1 block text-sm text-slate-600">Sunday {o.meetings[0].time}</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
