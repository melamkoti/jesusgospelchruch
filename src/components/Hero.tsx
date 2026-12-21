import { ArrowRight } from 'lucide-react';
import Img from './Img';
import { contact, tel, worshipPhotos } from '../data/site';

const heroPhoto = worshipPhotos[0];

export default function Hero() {
  return (
    <>
      {/* ---------- Hero banner ---------- */}
      <section id="home" className="bg-jgm-navy text-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pt-32 pb-16 lg:pt-40 lg:pb-24 grid grid-cols-1 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-12 lg:gap-16 items-center">
          <div>
            <p className="font-telugu text-lg text-jgm-gold">జీసస్ గాస్పెల్ చర్చ్ · మాచవరం</p>

            <h1 className="mt-4 font-serif font-bold leading-[1.15] text-[2.6rem] sm:text-6xl">
              <span className="block">Jesus Gospel</span>
              <span className="block mt-1 logo-text italic font-normal">Ministries</span>
            </h1>

            <p className="mt-6 flex items-center gap-3">
              <span className="ribbon font-telugu text-xl">నిత్యజీవము</span>
              <span className="text-sm text-white/60">Eternal Life</span>
            </p>

            <p className="mt-7 text-lg text-white/80 max-w-lg leading-relaxed">
              A Telugu Christian church in Machavaram, Andhra Pradesh. Join us for Sunday worship, prayer meetings and
              gospel preaching at our five churches in Palnadu District.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href="/service-timings/" className="btn-primary">
                Service timings <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#support" className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                Support the ministry
              </a>
            </div>
          </div>

          <figure>
            <div className="bg-white p-2 sm:p-3 shadow-2xl rotate-[0.6deg]">
              <Img
                photo={heroPhoto}
                sizes="(min-width: 1024px) 460px, 100vw"
                priority
                className="block w-full h-auto aspect-[4/3] object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-white/55">
              Sunday worship at Jesus Gospel Church, Machavaram
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- Scripture & visitor info ---------- */}
      <section className="bg-jgm-cream border-b border-jgm-rule">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-14 grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-10 lg:gap-16 items-start">
          <blockquote className="border-l-2 border-jgm-red pl-6">
            <p className="font-serif text-xl sm:text-2xl italic text-jgm-navy leading-relaxed">
              “For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not
              perish, but have everlasting life.”
            </p>
            <footer className="mt-3 text-sm font-semibold text-jgm-red">John 3:16</footer>
          </blockquote>

          {/* Quick facts for first-time visitors */}
          <dl className="divide-y divide-jgm-rule border-y border-jgm-rule text-[15px]">
            {[
              { label: 'Sunday worship', value: '9:30 AM, Machavaram', href: '/branches/machavaram/' },
              { label: 'Our churches', value: '5 in Palnadu District', href: '/branches/' },
              { label: 'Prayer requests', value: contact.phones[0], href: tel(contact.phones[0]) },
            ].map(({ label, value, href }) => (
              <div key={label} className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-slate-500">{label}</dt>
                <dd>
                  <a href={href} className="font-semibold text-jgm-navy hover:text-jgm-red">
                    {value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
