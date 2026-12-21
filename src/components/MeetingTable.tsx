import useToday from '../lib/useToday';
import { WEEKDAYS, type Meeting } from '../data/site';

/** Timetable of a branch's meetings, with a "Today" tag added after load. */
export default function MeetingTable({ meetings }: { meetings: Meeting[] }) {
  const now = useToday();
  const today = now ? WEEKDAYS[now.getDay()] : null;
  return (
    <div className="overflow-x-auto border-y-2 border-jgm-navy">
      <table className="w-full text-left">
        <caption className="sr-only">Worship and prayer meeting timings</caption>
        <thead className="border-b border-jgm-navy/30 text-xs uppercase tracking-[0.12em] text-slate-500">
          <tr>
            <th scope="col" className="px-4 sm:px-6 py-3">Meeting</th>
            <th scope="col" className="px-4 sm:px-6 py-3">Day</th>
            <th scope="col" className="px-4 sm:px-6 py-3 text-right">Time</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-jgm-rule">
          {meetings.map((m) => (
            <tr key={m.name + m.when} className={m.when === 'Sunday' ? 'bg-jgm-cream/70' : ''}>
              <th scope="row" className="px-4 sm:px-6 py-3 font-semibold text-jgm-navy">
                {m.name}
                <span className="block font-telugu text-sm font-normal text-slate-500">{m.te}</span>
              </th>
              <td className="px-4 sm:px-6 py-3 text-slate-700">
                {m.when}
                {today === m.when && (
                  <span className="ml-2 text-[11px] font-semibold uppercase tracking-wider text-jgm-red">Today</span>
                )}
              </td>
              <td className="px-4 sm:px-6 py-3 text-right font-semibold text-jgm-navy whitespace-nowrap">
                <time dateTime={m.start}>{m.time}</time>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
