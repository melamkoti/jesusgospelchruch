import { MapPin, Globe2, HeartHandshake, Clock, Church, Phone } from 'lucide-react';
import { contact, tel } from '../data/site';

export default function Hero() {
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

            <p className="mt-5 font-telugu text-xl text-jgm-gold">జీసస్ గాస్పెల్ చర్చ్ · మాచవరం</p>

            <p className="mt-6 text-lg sm:text-xl text-white/85 max-w-xl mx-auto lg:mx-0">
              Join us in worship, fellowship, and spiritual growth. One family, many branches,
              one message of hope.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
              <a href="#branches" className="btn-primary">
                <MapPin className="h-5 w-5" /> Service Timings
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

        {/* Quick facts for first-time visitors */}
        <div className="max-w-5xl mx-auto px-4 mt-10 grid sm:grid-cols-3 gap-4">
          {[
            { icon: Clock, label: 'Sunday Worship', value: '9:30 AM · Machavaram', href: '#branches' },
            { icon: Church, label: 'Our Churches', value: '5 branches in Palnadu', href: '#branches' },
            { icon: Phone, label: 'Prayer Requests', value: contact.phones[0], href: tel(contact.phones[0]) },
          ].map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              className="flex items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              <span className="h-12 w-12 shrink-0 grid place-items-center rounded-full bg-jgm-red/10 text-jgm-red">
                <Icon className="h-6 w-6" />
              </span>
              <span className="text-left">
                <span className="block text-xs uppercase tracking-wider text-slate-500">{label}</span>
                <span className="block font-semibold text-jgm-navy">{value}</span>
              </span>
            </a>
          ))}
        </div>
      </section>

    </>
  );
}
