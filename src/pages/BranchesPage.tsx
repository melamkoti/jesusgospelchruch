import PageHeader, { type Crumb } from '../components/PageHeader';
import Section, { MoreLink } from '../components/Section';
import BranchCards from '../components/Branches';
import { branches, branchUrl } from '../data/site';

export default function BranchesPage({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <>
      <PageHeader
        title="Our Church Branches"
        te="జీసస్ గాస్పెల్ చర్చ్ శాఖలు"
        intro="Jesus Gospel Church meets in five places in Palnadu District, Andhra Pradesh. Find the church nearest to you."
        crumbs={crumbs}
      />
      <Section tone="cream">
        <p className="mb-10 max-w-3xl text-lg text-slate-700 leading-relaxed">
          Our main church is in <a href={branchUrl(branches[0])} className="prose-link font-semibold">Machavaram</a>, with
          branches at Kothapalem, Piduguralla, Vemavaram and Pinnelli. Every church holds a Sunday worship service in
          Telugu and its own weekly and monthly prayer meetings. Open a church to see its full timetable, address and map.
        </p>
        <BranchCards />
      </Section>
      <Section narrow eyebrow="Addresses" title="Church addresses">
        <ul className="divide-y divide-jgm-rule border-y border-jgm-rule">
          {branches.map((b) => (
            <li key={b.slug} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-4">
              <span>
                <a href={branchUrl(b)} className="font-serif text-lg font-bold text-jgm-navy hover:text-jgm-red">
                  Jesus Gospel Church, {b.place}
                </a>
                <span className="block text-slate-600">
                  {b.address}
                  {b.postalCode ? ` – ${b.postalCode}` : ''}, Andhra Pradesh
                </span>
              </span>
              <span className="text-sm font-semibold text-jgm-navy whitespace-nowrap">
                Sunday {b.meetings[0].time}
              </span>
            </li>
          ))}
        </ul>
        <MoreLink href="/service-timings/">Compare all worship & prayer timings</MoreLink>
      </Section>
    </>
  );
}
