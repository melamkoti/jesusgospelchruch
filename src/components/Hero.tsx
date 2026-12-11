import { QRCodeSVG } from 'qrcode.react';
import { MapPin, Globe2, HeartHandshake } from 'lucide-react';
import SeniorPastor from '../assets/senior-pastor.jpg';
import AssociatePastor from '../assets/associate-pastor.jpg';
import SectionHeading from './SectionHeading';

export default function Hero() {
  const pastors = [
    {
      name: 'Rev. Peram Sundharao',
      role: 'Senior Pastor',
      image: SeniorPastor,
    },
    {
      name: 'Rev. Peram Mery',
      role: 'Associate Pastor',
      image: AssociatePastor,
    },
  ];

  const paymentMethods = [
    {
      name: 'Church Offering',
      qrCode: 'https://example.com/church-offering',
      description: 'For regular tithes and offerings',
    },
    {
      name: 'Building Fund',
      qrCode: 'https://example.com/building-fund',
      description: 'Support our church building projects',
    },
  ];

  return (
    <>
      {/* ---------- Hero banner ---------- */}
      <section
        id="home"
        className="relative min-h-screen overflow-hidden bg-gradient-to-br from-jgm-navy via-[#0F3A6B] to-jgm-blue"
      >
        <div className="absolute inset-0 globe-grid" />
        {/* soft glows in logo colours */}
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-jgm-red/30 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-jgm-sky/25 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24 grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-sm text-jgm-sky backdrop-blur">
              <Globe2 className="h-4 w-4" /> Taking the Gospel to every nation
            </span>

            <h1 className="mt-6 font-serif font-black leading-[1.05]">
              <span className="block text-3xl sm:text-4xl text-white">Jesus Gospel</span>
              <span className="block text-6xl sm:text-7xl md:text-8xl logo-text">Ministries</span>
            </h1>

            <div className="mt-6">
              <span className="ribbon font-telugu text-2xl sm:text-3xl">నిత్యజీవము</span>
              <p className="mt-2 text-sm uppercase tracking-[0.3em] text-white/60">Eternal Life</p>
            </div>

            <p className="mt-6 text-lg sm:text-xl text-white/85 max-w-xl mx-auto lg:mx-0">
              Join us in worship, fellowship, and spiritual growth. One family, many branches,
              one message of hope.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
              <a href="#branches" className="btn-primary">
                <MapPin className="h-5 w-5" /> Find Your Nearest Branch
              </a>
              <a href="#support" className="btn-outline">
                <HeartHandshake className="h-5 w-5" /> Support the Ministry
              </a>
            </div>
          </div>

          {/* Logo inside an orbiting "globe" */}
          <div className="relative mx-auto h-72 w-72 sm:h-96 sm:w-96">
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-jgm-sky/40 animate-spin-slow" />
            <div className="absolute inset-6 rounded-full border border-white/20" />
            <span className="absolute top-2 left-1/2 -translate-x-1/2 h-4 w-4 rounded-full bg-jgm-red shadow-[0_0_20px] shadow-jgm-red" />
            <span className="absolute bottom-10 left-4 h-3 w-3 rounded-full bg-jgm-gold shadow-[0_0_16px] shadow-jgm-gold" />
            <span className="absolute top-1/3 right-0 h-3 w-3 rounded-full bg-jgm-green shadow-[0_0_16px] shadow-jgm-green" />
            <img
              src="/jgm-logo.jpg"
              alt="Jesus Gospel Ministries"
              className="absolute inset-12 rounded-full object-cover shadow-2xl shadow-black/50 ring-8 ring-white/90 animate-float"
            />
          </div>
        </div>

        {/* wave into next section */}
        <svg className="absolute bottom-0 w-full text-jgm-cream" viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path fill="currentColor" d="M0,48 C360,96 1080,0 1440,48 L1440,80 L0,80 Z" />
        </svg>
      </section>

      {/* ---------- Scripture band ---------- */}
      <section className="bg-jgm-cream py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="font-serif text-2xl sm:text-3xl italic text-jgm-navy leading-relaxed">
            “For God so loved the <span className="text-jgm-blue font-bold not-italic">world</span>, that he
            gave his only begotten Son, that whosoever believeth in him should not perish, but have{' '}
            <span className="text-jgm-red font-bold not-italic">everlasting life</span>.”
          </p>
          <p className="mt-4 font-semibold tracking-widest text-jgm-red">— JOHN 3:16</p>
        </div>
      </section>

      {/* ---------- Pastors + Support ---------- */}
      <section id="support" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <SectionHeading eyebrow="Shepherds" title="Our Pastors" />
              <div className="grid sm:grid-cols-2 gap-6">
                {pastors.map((pastor) => (
                  <div
                    key={pastor.name}
                    className="group relative text-center bg-white rounded-3xl border border-slate-100 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all p-6 overflow-hidden"
                  >
                    <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-r from-jgm-blue to-jgm-sky" />
                    <div className="relative mx-auto w-40 h-40 rounded-full p-1 bg-gradient-to-br from-jgm-red via-jgm-gold to-jgm-red mb-4">
                      <div className="w-full h-full overflow-hidden rounded-full border-4 border-white">
                        <img
                          src={pastor.image}
                          alt={pastor.name}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-jgm-navy">{pastor.name}</h3>
                    <p className="inline-block mt-2 px-4 py-1 text-sm font-semibold text-white bg-jgm-red rounded-full">
                      {pastor.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading eyebrow="Give" title="Support Our Ministry" />
              <div className="grid sm:grid-cols-2 gap-6">
                {paymentMethods.map((method) => (
                  <div
                    key={method.name}
                    className="text-center p-6 rounded-3xl bg-jgm-cream border-t-4 border-jgm-sky shadow-lg hover:shadow-2xl transition-shadow"
                  >
                    <h3 className="font-serif text-lg font-bold text-jgm-navy mb-4">{method.name}</h3>
                    <div className="inline-flex p-3 bg-white rounded-2xl shadow ring-2 ring-jgm-red/20 mb-4">
                      <QRCodeSVG value={method.qrCode} size={128} fgColor="#0A2342" />
                    </div>
                    <p className="text-sm text-slate-600">{method.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
