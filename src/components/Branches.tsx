import { MapPin, Clock, Navigation } from 'lucide-react';
import Chruch1 from '../assets/chruch.jpg';
import SectionHeading from './SectionHeading';

export default function Branches() {
  const branches = [
    {
      name: 'Jesus Gospel Church',
      tag: 'Main Church',
      place: 'Machavaram',
      address: 'Sc Colony near MPPW School, Machavaram',
      services: [
        { day: 'Sunday', time: '10:00 AM - 12:00 PM' },
        { day: 'Wednesday', time: '6:30 PM - 8:00 PM' },
      ],
      image: Chruch1,
    },
    {
      name: 'Jesus Gospel Church',
      tag: 'Branch',
      place: 'Vemavaram',
      address: 'Sc Colony Regulagadda Road, Vemavaram',
      services: [
        { day: 'Sunday', time: '9:30 AM - 11:30 AM' },
        { day: 'Tuesday', time: '7:00 PM - 8:30 PM' },
      ],
      image: Chruch1,
    },
    {
      name: 'Jesus Gospel Church',
      tag: 'Branch',
      place: 'Kothhapalem',
      address: 'Sc Colony Road, Kothhapalem',
      services: [
        { day: 'Sunday', time: '11:00 AM - 1:00 PM' },
        { day: 'Thursday', time: '6:30 PM - 8:00 PM' },
      ],
      image: Chruch1,
    },
    {
      name: 'Jesus Gospel Church',
      tag: 'Branch',
      place: 'Piduguralla',
      address: 'Railway Station Lane, Piduguralla',
      services: [
        { day: 'Sunday', time: '10:30 AM - 12:30 PM' },
        { day: 'Friday', time: '7:00 PM - 8:30 PM' },
      ],
      image: Chruch1,
    },
    {
      name: 'Jesus Gospel Church',
      tag: 'Branch',
      place: 'Pinnelli',
      address: 'Sc Colony, Pinnelli',
      services: [
        { day: 'Sunday', time: '9:00 AM - 11:00 AM' },
        { day: 'Wednesday', time: '7:00 PM - 8:30 PM' },
      ],
      image: Chruch1,
    },
  ];

  return (
    <section id="branches" className="py-20 bg-gradient-to-b from-jgm-cream to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Andhra Pradesh"
          title="Our Church Branches"
          subtitle="From one village to many: find a Jesus Gospel Church family near you."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {branches.map((branch, index) => {
            const isMain = index === 0;
            return (
              <article
                key={branch.place}
                className={`group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all flex flex-col ${
                  isMain ? 'ring-4 ring-jgm-red/80 md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={branch.image}
                    alt={`${branch.name}, ${branch.place}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-jgm-navy/90 via-jgm-navy/20 to-transparent" />
                  <span
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      isMain ? 'bg-jgm-red text-white' : 'bg-jgm-sky text-white'
                    }`}
                  >
                    {branch.tag}
                  </span>
                  <span className="absolute top-4 right-4 h-10 w-10 grid place-items-center rounded-full bg-white/90 font-serif font-black text-jgm-red">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-jgm-gold text-sm font-semibold">{branch.name}</p>
                    <h3 className="text-2xl font-serif font-extrabold text-white">{branch.place}</h3>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start gap-3 mb-5">
                    <MapPin className="h-5 w-5 text-jgm-red mt-0.5 shrink-0" />
                    <p className="text-slate-600">{branch.address}</p>
                  </div>
                  <ul className="space-y-2 mb-6">
                    {branch.services.map((service) => (
                      <li
                        key={service.day}
                        className="flex items-center gap-3 rounded-xl bg-jgm-cream px-3 py-2"
                      >
                        <Clock className="h-4 w-4 text-jgm-blue shrink-0" />
                        <span className="font-semibold text-jgm-navy w-24">{service.day}</span>
                        <span className="text-slate-600 text-sm">{service.time}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      branch.address + ', Andhra Pradesh'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center justify-center gap-2 rounded-full border-2 border-jgm-blue text-jgm-blue font-semibold py-2 hover:bg-jgm-blue hover:text-white transition-colors"
                  >
                    <Navigation className="h-4 w-4" /> Get Directions
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
