import { useState } from 'react';
import { Clock, MapPin, Download, Gift, Tent, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Lightbox from './Lightbox';
import { monthlyMeetings, resources } from '../data/site';

const accents = ['bg-jgm-red', 'bg-jgm-blue', 'bg-jgm-green', 'bg-[#5B2A86]', 'bg-[#C77700]'];

/** Next date (from now) on which a monthly meeting on `day` at hour:minute happens. */
function nextOccurrence(day: number, hour: number, minute: number, now = new Date()) {
  const d = new Date(now.getFullYear(), now.getMonth(), day, hour, minute);
  if (d < now) d.setMonth(d.getMonth() + 1);
  return d;
}

function daysUntil(d: Date) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const target = new Date(d);
  target.setHours(0, 0, 0, 0);
  const n = Math.round((target.getTime() - start.getTime()) / 86400000);
  return n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : `In ${n} days`;
}

const annual = [
  { icon: Gift, title: 'Christmas Celebrations', when: 'December', text: 'Special Christmas services and programs across all branches.' },
  { icon: Sparkles, title: 'New Year Celebration', when: '31 December', text: 'Thanksgiving and prayer as we enter the new year together.' },
  { icon: Tent, title: 'Feast of Tabernacles', te: 'పర్ణశాలల పండుగ', when: 'Every November', text: 'Three days of worship and prayer in decorated huts at Machavaram.' },
];

export default function Events() {
  const [active, setActive] = useState<number | null>(null);

  const upcoming = monthlyMeetings
    .map((m, i) => ({ ...m, accent: accents[i % accents.length], date: nextOccurrence(m.day, m.hour, m.minute) }))
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  return (
    <section id="events" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Gatherings"
          title="Upcoming Prayer Meetings"
          subtitle="Every month, each branch holds a special prayer night. Here are the next dates."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {upcoming.map((m, i) => (
            <article
              key={m.place}
              className={`relative rounded-3xl bg-jgm-cream p-5 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden ${
                i === 0 ? 'ring-4 ring-jgm-red/70' : ''
              }`}
            >
              {i === 0 && (
                <span className="absolute top-3 right-3 rounded-full bg-jgm-red px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                  Next
                </span>
              )}
              <div className={`w-20 rounded-2xl ${m.accent} text-white text-center py-2.5 shadow-lg`}>
                <div className="text-3xl font-serif font-black leading-none">{m.date.getDate()}</div>
                <div className="text-xs font-semibold uppercase tracking-wider mt-1">
                  {m.date.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                </div>
              </div>
              <h3 className="mt-4 font-serif text-lg font-bold text-jgm-navy">{m.name}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                <MapPin className="h-4 w-4 text-jgm-red" /> {m.place}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                <Clock className="h-4 w-4 text-jgm-blue" />
                {m.date.toLocaleDateString('en-IN', { weekday: 'short' })}, {m.time}
              </p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-jgm-blue">{daysUntil(m.date)}</p>
              <p className="text-xs text-slate-500">Every month on the {m.day}th</p>
            </article>
          ))}
        </div>

        {/* Yearly highlights */}
        <h3 className="mt-16 mb-6 text-center font-serif text-2xl font-bold text-jgm-navy">Yearly celebrations</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {annual.map(({ icon: Icon, title, te, when, text }) => (
            <div key={title} className="flex gap-4 rounded-3xl border border-slate-100 p-6 shadow-sm hover:shadow-lg transition-shadow">
              <span className="h-12 w-12 shrink-0 grid place-items-center rounded-2xl bg-jgm-gold/20 text-[#B07800]">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <h4 className="font-serif text-lg font-bold text-jgm-navy">{title}</h4>
                {te && <p className="font-telugu text-sm text-jgm-blue">{te}</p>}
                <p className="text-sm font-semibold text-jgm-red">{when}</p>
                <p className="mt-1 text-sm text-slate-600">{text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Downloads */}
        <div className="mt-16 rounded-3xl bg-gradient-to-br from-jgm-cream to-white p-6 sm:p-10 ring-1 ring-slate-100">
          <div className="text-center mb-8">
            <h3 className="font-serif text-2xl font-bold text-jgm-navy">2027 Church Calendar & Song Book</h3>
            <p className="text-slate-600 mt-1">Tap to view, then use the download button to save to your phone.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {resources.map((r, i) => (
              <button
                key={r.src}
                type="button"
                onClick={() => setActive(i)}
                className="group text-left rounded-2xl bg-white overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="h-72 overflow-hidden bg-slate-100">
                  <img
                    src={r.thumb}
                    alt={r.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-jgm-navy">{r.title}</p>
                    <p className="text-sm text-slate-500 font-telugu">{r.caption}</p>
                  </div>
                  <Download className="h-5 w-5 text-jgm-blue shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <Lightbox photos={resources} index={active} onClose={() => setActive(null)} allowDownload />
    </section>
  );
}
