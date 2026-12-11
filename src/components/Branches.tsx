import { MapPin, Clock, Navigation, CalendarDays } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { branches, churchBanner } from '../data/site';

const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

export default function Branches() {
  return (
    <section id="branches" className="py-20 bg-gradient-to-b from-jgm-cream to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Service Timings"
          title="Our Churches & Meeting Times"
          subtitle="ఆరాధన క్రమములు · Five Jesus Gospel Church families in Palnadu District. Come and worship with us."
        />

        <img
          src={churchBanner.src}
          alt={churchBanner.title}
          loading="lazy"
          className="w-full rounded-3xl shadow-xl mb-12"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {branches.map((branch, index) => {
            const [worship, ...others] = branch.meetings;
            return (
              <article
                key={branch.place}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all flex flex-col"
              >
                <header className={`relative bg-gradient-to-br ${branch.color} px-6 pt-6 pb-5 text-white`}>
                  <span className="absolute top-5 right-5 h-10 w-10 grid place-items-center rounded-full bg-white/20 font-serif font-black">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="inline-block rounded-full bg-white/20 px-3 py-0.5 text-xs font-bold uppercase tracking-wider">
                    {branch.tag}
                  </span>
                  <h3 className="mt-3 text-3xl font-serif font-extrabold">{branch.place}</h3>
                  <p className="font-telugu text-lg text-white/90">{branch.te}</p>

                  <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white/15 px-4 py-3 backdrop-blur">
                    <Clock className="h-6 w-6 shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-white/80">
                        {worship.name} · {worship.te}
                      </p>
                      <p className="text-xl font-bold">
                        {worship.when}, {worship.time}
                      </p>
                    </div>
                  </div>
                </header>

                <div className="p-6 flex-1 flex flex-col">
                  <ul className="divide-y divide-slate-100 mb-5">
                    {others.map((m) => {
                      const isToday = m.when === today;
                      return (
                        <li key={m.name + m.when} className="py-2.5 flex items-start gap-3">
                          <CalendarDays className="h-4 w-4 text-jgm-blue mt-1 shrink-0" />
                          <div className="flex-1">
                            <p className="font-semibold text-jgm-navy leading-tight">
                              {m.name}
                              {isToday && (
                                <span className="ml-2 align-middle rounded-full bg-jgm-red px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                                  Today
                                </span>
                              )}
                            </p>
                            <p className="font-telugu text-xs text-slate-500">{m.te}</p>
                          </div>
                          <p className="text-right text-sm text-slate-600 leading-tight">
                            {m.when}
                            <span className="block font-semibold text-jgm-navy">{m.time}</span>
                          </p>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-auto">
                    <div className="flex items-start gap-2 mb-4 text-sm text-slate-600">
                      <MapPin className="h-4 w-4 text-jgm-red mt-0.5 shrink-0" />
                      <span>{branch.address}</span>
                    </div>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        branch.address + ', Palnadu, Andhra Pradesh'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full border-2 border-jgm-blue text-jgm-blue font-semibold py-2 hover:bg-jgm-blue hover:text-white transition-colors"
                    >
                      <Navigation className="h-4 w-4" /> Get Directions
                    </a>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Fill the last grid slot with an invitation */}
          <aside className="rounded-3xl bg-jgm-navy text-white p-8 flex flex-col justify-center text-center shadow-lg md:col-span-2 lg:col-span-1">
            <p className="font-telugu text-2xl text-jgm-gold">అందరికీ స్వాగతం</p>
            <h3 className="mt-2 font-serif text-2xl font-bold">Everyone is welcome</h3>
            <p className="mt-3 text-white/80">
              New to Jesus Gospel Church? Call us and we will gladly help you find the nearest branch and
              meeting time.
            </p>
            <a href="#contact" className="btn-primary mt-6 self-center">
              Contact Us
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
