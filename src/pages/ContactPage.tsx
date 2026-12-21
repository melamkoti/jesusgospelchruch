import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import PageHeader, { type Crumb } from '../components/PageHeader';
import Section from '../components/Section';
import { branches, branchUrl, contact, tel } from '../data/site';
import { mapsEmbed } from '../seo/schema';

export default function ContactPage({ crumbs }: { crumbs: Crumb[] }) {
  const main = branches[0];
  return (
    <>
      <PageHeader
        title="Contact Jesus Gospel Ministries"
        te="సంప్రదించండి"
        intro="For prayer requests, church visits, service timings or ministry enquiries, call or WhatsApp Bishop Peram Sundara Rao."
        crumbs={crumbs}
      />
      <Section>
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-6">
            <div className="border-t-2 border-jgm-navy pt-6">
              <h2 className="font-serif text-2xl font-bold text-jgm-navy">{contact.bishop}</h2>
              <p className="text-slate-500">Jesus Gospel Ministries · Jesus Gospel Church</p>
              <address className="not-italic mt-5 space-y-4 text-slate-700">
                <p className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-jgm-red mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    {contact.addressLines.map((l) => (
                      <span key={l} className="block">{l}</span>
                    ))}
                  </span>
                </p>
                {contact.phones.map((p) => (
                  <a key={p} href={tel(p)} className="flex items-center gap-3 font-semibold text-jgm-navy hover:text-jgm-red">
                    <Phone className="h-5 w-5 text-jgm-blue" aria-hidden="true" /> {p}
                  </a>
                ))}
                <a href={`mailto:${contact.email}`} className="flex items-center gap-3 hover:text-jgm-red">
                  <Mail className="h-5 w-5 text-jgm-blue" aria-hidden="true" /> {contact.email}
                </a>
              </address>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-[3px] bg-[#1a8d4a] px-5 py-2.5 font-semibold text-white hover:bg-[#12703a]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> Message us on WhatsApp
              </a>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-bold text-jgm-navy">Visit a church near you</h2>
              <ul className="mt-4 divide-y divide-jgm-rule border-y border-jgm-rule">
                {branches.map((b) => (
                  <li key={b.slug} className="flex items-center justify-between gap-3 py-3">
                    <a href={branchUrl(b)} className="font-semibold text-jgm-navy hover:text-jgm-red">
                      {b.place} <span className="font-telugu text-sm font-normal text-slate-500">{b.te}</span>
                      <span className="block text-sm font-normal text-slate-600">{b.address}</span>
                    </a>
                    <span className="text-sm font-semibold text-jgm-navy whitespace-nowrap">Sun {b.meetings[0].time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="overflow-hidden border border-jgm-rule bg-white">
            <div className="aspect-[4/3] bg-jgm-cream">
              <iframe title="Map: Jesus Gospel Church, Machavaram (main church)" src={mapsEmbed(main)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" />
            </div>
            <p className="px-5 py-4 text-sm text-slate-600">
              Main church: Jesus Gospel Church, {main.address}. <a href={branchUrl(main)} className="font-semibold text-jgm-red">Timings & directions</a>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
