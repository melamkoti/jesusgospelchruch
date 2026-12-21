import { Clock, MapPin } from 'lucide-react';
import useToday from '../lib/useToday';
import { monthlyMeetings, branchUrl } from '../data/site';

const accents = ['text-jgm-red', 'text-jgm-blue', 'text-jgm-green', 'text-[#4B2E5A]', 'text-[#8A5A12]'];

/** Next date (from now) on which a monthly meeting happens. */
function nextOccurrence(day: number, start: string, now: Date) {
  const [h, m] = start.split(':').map(Number);
  const d = new Date(now.getFullYear(), now.getMonth(), day, h, m);
  if (d < now) d.setMonth(d.getMonth() + 1);
  return d;
}

function daysUntil(d: Date, now: Date) {
  const a = new Date(now);
  a.setHours(0, 0, 0, 0);
  const b = new Date(d);
  b.setHours(0, 0, 0, 0);
  const n = Math.round((b.getTime() - a.getTime()) / 86400000);
  return n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : `In ${n} days`;
}

/**
 * Monthly prayer nights. The pre-rendered HTML lists them by day of month;
 * once the page loads they are re-ordered by the next upcoming date.
 */
export default function UpcomingMeetings() {
  const now = useToday();
  const list = monthlyMeetings.map((m, i) => ({
    ...m,
    accent: accents[i % accents.length],
    next: now ? nextOccurrence(m.day, m.start, now) : null,
  }));
  if (now) list.sort((a, b) => (a.next as Date).getTime() - (b.next as Date).getTime());

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-5">
      {list.map((m, i) => (
        <article
          key={m.branch.slug}
          className={`relative flex gap-4 sm:block bg-white border rounded-[4px] p-4 sm:p-5 ${now && i === 0 ? 'border-jgm-red border-l-4 sm:border-l sm:border-t-4' : 'border-jgm-rule'}`}
        >
          {now && i === 0 && (
            <span className="absolute top-4 right-4 text-[11px] font-semibold uppercase tracking-wider text-jgm-red">Next</span>
          )}
          <div className={`${m.accent} w-16 shrink-0 border-r border-jgm-rule pr-4 sm:w-auto sm:border-r-0 sm:pr-0 sm:border-b sm:pb-3`}>
            <div className="text-3xl sm:text-4xl font-serif font-bold leading-none">{m.day}</div>
            <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider mt-1.5 text-slate-500">
              {m.next ? m.next.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : 'Monthly'}
            </div>
          </div>
          <div className="min-w-0 flex-1">
          <h3 className="sm:mt-4 pr-10 sm:pr-0 font-serif text-lg font-bold leading-snug text-jgm-navy">{m.name}</h3>
          <p className="font-telugu text-sm text-slate-500">{m.te}</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
            <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <a href={branchUrl(m.branch)} className="hover:text-jgm-red underline-offset-2 hover:underline">
              {m.branch.place}
            </a>
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
            <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            {m.next ? `${m.next.toLocaleDateString('en-IN', { weekday: 'short' })}, ` : ''}
            {m.time}
          </p>
          <p className="mt-2 sm:mt-3 text-xs font-semibold uppercase tracking-wider text-jgm-red sm:min-h-[1rem]">{m.next && now ? daysUntil(m.next, now) : ''}</p>
          <p className="text-xs text-slate-500">Every month on the {m.day}th</p>
          </div>
        </article>
      ))}
    </div>
  );
}
