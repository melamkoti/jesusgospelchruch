import { Award, BookOpen, Phone, Users, MessageCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Img from './Img';
import { bishopPortrait, associatePastor, contact, tel } from '../data/site';

const highlights = [
  { icon: Award, text: 'Consecrated Bishop · Global Evangelical Mission Council (2023)' },
  { icon: BookOpen, text: 'Bachelor of Theology & Diploma of Christian Studies (2024)' },
  { icon: Users, text: 'AP State Vice President · AP United Pastor’s Fellowship' },
];

/** Home-page introduction to the bishop; the full profile lives at /bishop-peram-sundara-rao/. */
export default function BishopIntro() {
  return (
    <section id="bishop" className="py-14 sm:py-20 bg-jgm-paper">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Our Shepherd" title="Meet Our Bishop" />

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 items-center">
          {/* Portrait */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute inset-x-4 bottom-0 top-14 sm:top-20 bg-jgm-cream border border-jgm-rule" aria-hidden="true" />
            <Img
              photo={bishopPortrait}
              sizes="380px"
              className="relative mx-auto h-[22rem] sm:h-[34rem] w-auto"
            />
            <p className="relative border-t-2 border-jgm-red bg-jgm-paper pt-2 text-center text-sm font-semibold uppercase tracking-[0.14em] text-jgm-navy">
              Senior Pastor
            </p>
          </div>

          {/* Text */}
          <div>
            <p className="font-telugu text-lg text-jgm-red">బిషప్. పేరం సుందరరావు గారు</p>
            <h3 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-jgm-navy">
              Bishop Peram Sundara Rao
            </h3>
            <p className="mt-2 text-slate-500">
              Jesus Gospel Church · Jesus Gospel Ministries, Machavaram
            </p>

            <p className="mt-6 text-slate-700 text-lg leading-relaxed max-w-2xl">
              Bishop Peram Sundara Rao shepherds the Jesus Gospel Church family across five branches in
              Palnadu District: Machavaram, Kothapalem, Piduguralla, Vemavaram and Pinnelli. Week by
              week he leads worship, prayer and fasting meetings, and nurtures the youth, women and
              children of the church.
            </p>

            <ul className="mt-6 max-w-xl divide-y divide-jgm-rule border-y border-jgm-rule">
              {highlights.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 py-3">
                  <Icon className="h-4 w-4 text-jgm-red mt-1 shrink-0" aria-hidden="true" />
                  <span className="text-jgm-navy">{text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/bishop-peram-sundara-rao/" className="btn-primary">
                Profile & achievements
              </a>
              <a
                href={tel(contact.phones[0])}
                className="inline-flex items-center gap-2 rounded-[3px] border border-jgm-navy/30 px-5 py-2.5 font-semibold text-jgm-navy hover:border-jgm-navy"
              >
                <Phone className="h-4 w-4" aria-hidden="true" /> Call for prayer
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[3px] border border-jgm-navy/30 px-5 py-2.5 font-semibold text-[#12703a] hover:border-[#12703a]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
              </a>
            </div>

            {/* Associate pastor */}
            <div className="mt-10 flex items-center gap-4 border-t border-jgm-rule pt-6">
              <div className="h-16 w-16 shrink-0">
                <Img
                  photo={associatePastor}
                  alt="Rev. Peram Mery, Associate Pastor of Jesus Gospel Church"
                  sizes="80px"
                  className="h-full w-full rounded-full object-cover object-top"
                />
              </div>
              <div>
                <p className="font-serif text-lg font-bold text-jgm-navy">Rev. Peram Mery</p>
                <p className="text-sm text-slate-500">Associate Pastor · Bachelor of Theology (2024)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
