import { Award, BookOpen, Phone, Users, MessageCircle } from 'lucide-react';
const AssociatePastor = '/images/bishop/rev-peram-mery-associate-pastor.jpg';
import SectionHeading from './SectionHeading';
import { bishopPortrait, contact, tel } from '../data/site';

const highlights = [
  { icon: Award, text: 'Consecrated Bishop · Global Evangelical Mission Council (2023)' },
  { icon: BookOpen, text: 'Bachelor of Theology & Diploma of Christian Studies (2024)' },
  { icon: Users, text: 'AP State Vice President · AP United Pastor’s Fellowship' },
];

export default function BishopIntro() {
  return (
    <section id="about" className="relative py-20 bg-white overflow-hidden">
      <div className="absolute -right-40 top-20 h-[30rem] w-[30rem] rounded-full bg-pink-100/70 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Our Shepherd" title="Meet Our Bishop" />

        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 items-center">
          {/* Portrait */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute inset-x-6 bottom-0 top-16 rounded-[2.5rem] bg-gradient-to-b from-pink-50 via-white to-jgm-cream ring-1 ring-pink-100 shadow-xl" />
            <img
              src={bishopPortrait}
              alt="Bishop Peram Sundara Rao"
              loading="lazy"
              className="relative mx-auto h-[30rem] sm:h-[34rem] w-auto drop-shadow-xl"
            />
            <div className="absolute -bottom-5 inset-x-0 mx-auto w-max rounded-full bg-jgm-red px-6 py-2 text-white font-semibold shadow-lg">
              Senior Pastor
            </div>
          </div>

          {/* Text */}
          <div className="text-center lg:text-left">
            <p className="font-telugu text-xl text-jgm-blue">బిషప్. పేరం సుందరరావు గారు</p>
            <h3 className="mt-1 font-serif text-3xl sm:text-4xl font-black text-jgm-navy">
              Bishop Peram Sundara Rao
            </h3>
            <p className="mt-2 text-jgm-red font-semibold">
              Jesus Gospel Church · Jesus Gospel Ministries, Machavaram
            </p>

            <p className="mt-6 text-slate-600 text-lg leading-relaxed">
              Bishop Peram Sundara Rao shepherds the Jesus Gospel Church family across five branches in
              Palnadu District: Machavaram, Kothapalem, Piduguralla, Vemavaram and Pinnelli. Week by
              week he leads worship, prayer and fasting meetings, and nurtures the youth, women and
              children of the church.
            </p>

            <ul className="mt-6 space-y-3 text-left max-w-xl mx-auto lg:mx-0">
              {highlights.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 rounded-2xl bg-jgm-cream px-4 py-3">
                  <Icon className="h-5 w-5 text-jgm-red mt-0.5 shrink-0" />
                  <span className="text-jgm-navy font-medium">{text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
              <a href="#achievements" className="btn-primary">
                <Award className="h-5 w-5" /> View Achievements
              </a>
              <a
                href={tel(contact.phones[0])}
                className="inline-flex items-center gap-2 rounded-full border-2 border-jgm-blue px-6 py-3 font-semibold text-jgm-blue hover:bg-jgm-blue hover:text-white transition-colors"
              >
                <Phone className="h-5 w-5" /> Call for Prayer
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#25D366] px-6 py-3 font-semibold text-[#128C7E] hover:bg-[#25D366] hover:text-white transition-colors"
              >
                <MessageCircle className="h-5 w-5" /> WhatsApp
              </a>
            </div>

            {/* Associate pastor */}
            <div className="mt-10 inline-flex items-center gap-4 rounded-3xl border border-slate-100 bg-white p-4 pr-8 shadow-lg text-left">
              <div className="h-20 w-20 shrink-0 rounded-full p-1 bg-gradient-to-br from-jgm-red via-jgm-gold to-jgm-red">
                <img
                  src={AssociatePastor}
                  alt="Rev. Peram Mery"
                  loading="lazy"
                  className="h-full w-full rounded-full object-cover object-top border-2 border-white"
                />
              </div>
              <div>
                <p className="font-serif text-lg font-bold text-jgm-navy">Rev. Peram Mery</p>
                <p className="text-sm font-semibold text-jgm-red">Associate Pastor</p>
                <p className="text-sm text-slate-500">Bachelor of Theology (2024)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
