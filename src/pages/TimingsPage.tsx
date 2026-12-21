import PageHeader, { type Crumb } from '../components/PageHeader';
import Section, { MoreLink } from '../components/Section';
import { branches, branchUrl, monthlyMeetings, WEEKDAYS } from '../data/site';

const toMinutes = (start: string) => {
  const [h, m] = start.split(':').map(Number);
  return h * 60 + m;
};

const sundays = branches
  .map((b) => ({ b, m: b.meetings.find((m) => m.when === 'Sunday')! }))
  .sort((x, y) => toMinutes(x.m.start) - toMinutes(y.m.start));

const weekdays = WEEKDAYS.slice(1).map((day) => ({
  day,
  items: branches
    .flatMap((b) => b.meetings.filter((m) => m.when === day).map((m) => ({ b, m })))
    .sort((x, y) => toMinutes(x.m.start) - toMinutes(y.m.start)),
})).filter((d) => d.items.length);

const meetingTypes = [
  { name: 'Sunday Worship', te: 'ఆరాధన', text: 'The main weekly service: songs of praise, prayer and the preaching of the Word, in Telugu.' },
  { name: 'Intercessory Prayer', te: 'విజ్ఞాపన ప్రార్థన', text: 'A mid-week meeting given to praying for one another and for the needs brought to the church.' },
  { name: 'Fasting Prayer', te: 'ఉపవాస ప్రార్థన', text: 'Prayer joined with fasting, held weekly at every branch.' },
  { name: "Women's Fellowship", te: 'స్త్రీల సమాజం', text: 'A weekly gathering of the women of the church for prayer and the Word.' },
  { name: 'All-Night Prayer', te: 'సంపూర్ణ రాత్రి ప్రార్థన', text: 'Once a month each branch prays through the night, starting in the evening.' },
];

function BranchLink({ b }: { b: (typeof branches)[number] }) {
  return (
    <a href={branchUrl(b)} className="font-semibold text-jgm-navy hover:text-jgm-red hover:underline">
      {b.place}
    </a>
  );
}

export default function TimingsPage({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <>
      <PageHeader
        title="Sunday Service & Prayer Meeting Timings"
        te="ఆరాధన క్రమములు"
        intro="Every worship service and prayer meeting of Jesus Gospel Church, by day of the week, across all five branches."
        crumbs={crumbs}
      />

      <Section narrow eyebrow="ఆరాధన" title="Sunday worship services">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sundays.map(({ b, m }) => (
            <li key={b.slug} className={`${b.color} rounded-[4px] p-5 text-white`}>
              <a href={branchUrl(b)} className="block">
                <span className="block text-3xl font-serif font-bold">
                  <time dateTime={m.start}>{m.time}</time>
                </span>
                <span className="mt-1 block font-semibold">Jesus Gospel Church, {b.place}</span>
                <span className="block font-telugu text-white/75">{b.te}</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="cream" narrow eyebrow="Weekly" title="Weekday prayer meetings">
        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
          {weekdays.map(({ day, items }) => (
            <div key={day} className="border-t-2 border-jgm-navy pt-3">
              <h3 className="font-serif text-xl font-bold text-jgm-red">{day}</h3>
              <ul className="mt-2 divide-y divide-jgm-rule">
                {items.map(({ b, m }) => (
                  <li key={b.slug + m.name} className="flex flex-wrap items-baseline justify-between gap-2 py-2">
                    <span>
                      <span className="font-semibold text-jgm-navy">{m.name}</span>{' '}
                      <span className="font-telugu text-sm text-slate-500">{m.te}</span>
                      <span className="text-slate-600"> · </span>
                      <BranchLink b={b} />
                    </span>
                    <time dateTime={m.start} className="font-semibold text-jgm-navy">
                      {m.time}
                    </time>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section narrow eyebrow="Monthly" title="Monthly prayer meetings">
        <ul className="divide-y divide-jgm-rule border-y border-jgm-rule">
          {monthlyMeetings.map((m) => (
            <li key={m.branch.slug} className="flex flex-wrap items-center justify-between gap-2 py-4">
              <span>
                <span className="font-semibold text-jgm-navy">{m.day}th of every month</span>
                <span className="text-slate-600"> · {m.name} </span>
                <span className="font-telugu text-sm text-slate-500">{m.te}</span>
                <span className="text-slate-600"> · </span>
                <BranchLink b={m.branch} />
              </span>
              <time dateTime={m.start} className="font-semibold text-jgm-navy">
                {m.time}
              </time>
            </li>
          ))}
        </ul>
        <MoreLink href="/events/">See the next prayer meeting dates</MoreLink>
      </Section>

      <Section tone="cream" narrow eyebrow="Our meetings" title="What happens at each meeting">
        <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-6">
          {meetingTypes.map((t) => (
            <div key={t.name} className="border-t border-jgm-rule pt-4">
              <dt className="font-serif text-lg font-bold text-jgm-navy">
                {t.name} <span className="font-telugu text-base font-normal text-jgm-red">{t.te}</span>
              </dt>
              <dd className="mt-1 text-slate-600">{t.text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-slate-600">
          Everyone is welcome at every meeting. To confirm a time, call <a href="tel:+919866237573" className="font-semibold text-jgm-red">+91 98662 37573</a>.
        </p>
      </Section>
    </>
  );
}
