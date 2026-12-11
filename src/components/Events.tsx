import { Clock } from 'lucide-react';
import SectionHeading from './SectionHeading';

export default function Events() {
  const events = [
    {
      title: 'Easter Sunday Service',
      day: '31',
      month: 'Mar',
      year: '2025',
      time: '10:00 AM',
      description: 'Join us for a special Easter celebration service.',
      accent: 'bg-jgm-red',
    },
    {
      title: 'Community Outreach',
      day: '15',
      month: 'Jun',
      year: '2025',
      time: '9:00 AM',
      description: 'Serving our local community through various activities.',
      accent: 'bg-jgm-blue',
    },
    {
      title: 'Youth Conference',
      day: '20',
      month: 'Jul',
      year: '2025',
      time: '2:00 PM',
      description: 'Annual youth conference with worship and workshops.',
      accent: 'bg-jgm-green',
    },
  ];

  return (
    <section id="events" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Gatherings" title="Upcoming Events" subtitle="Join us for these special occasions" />

        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event) => (
            <article
              key={event.title}
              className="group relative flex gap-5 rounded-3xl bg-jgm-cream p-6 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all overflow-hidden"
            >
              <span className={`absolute inset-y-0 left-0 w-1.5 ${event.accent}`} />
              <div className={`shrink-0 w-20 rounded-2xl ${event.accent} text-white text-center py-3 shadow-lg`}>
                <div className="text-3xl font-serif font-black leading-none">{event.day}</div>
                <div className="text-sm font-semibold uppercase tracking-wider mt-1">{event.month}</div>
                <div className="text-xs opacity-80">{event.year}</div>
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-jgm-navy group-hover:text-jgm-red transition-colors">
                  {event.title}
                </h3>
                <p className="flex items-center gap-1.5 text-sm font-semibold text-jgm-blue mt-1 mb-2">
                  <Clock className="h-4 w-4" /> {event.time}
                </p>
                <p className="text-slate-600">{event.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
