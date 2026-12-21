import { MapPin, Clock, Navigation, ArrowRight } from 'lucide-react';
import { branches, branchUrl } from '../data/site';
import { mapsLink } from '../seo/schema';

/** Compact branch cards: Sunday worship time, address and links to the branch page and map. */
export default function BranchCards({ showWelcome = true }: { showWelcome?: boolean }) {
  return (
    <div className="m-carousel grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {branches.map((branch, index) => {
        const worship = branch.meetings[0];
        const weekly = branch.meetings.length - 1;
        return (
          <article
            key={branch.slug}
            className="group relative bg-white border border-jgm-rule rounded-[4px] overflow-hidden flex flex-col"
          >
            <header className={`relative ${branch.color} px-6 pt-5 pb-5 text-white`}>
              <p className="flex justify-between text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
                <span>{branch.tag}</span>
                <span aria-hidden="true">No. {index + 1}</span>
              </p>
              <h3 className="mt-2 text-[1.75rem] font-serif font-bold">
                <a href={branchUrl(branch)} className="after:absolute after:inset-0">
                  {branch.place}
                </a>
              </h3>
              <p className="font-telugu text-base text-white/80">{branch.te}</p>
              <p className="mt-4 flex items-center gap-2 border-t border-white/20 pt-3">
                <Clock className="h-4 w-4 shrink-0 text-white/70" aria-hidden="true" />
                <span className="font-semibold whitespace-nowrap">
                  {worship.when}, {worship.time}
                </span>
                <span className="hidden sm:inline text-sm text-white/70">· {worship.name}</span>
              </p>
            </header>

            <div className="relative px-6 py-5 flex-1 flex flex-col">
              <p className="flex items-start gap-2 text-slate-600">
                <MapPin className="h-4 w-4 text-slate-400 mt-1 shrink-0" aria-hidden="true" />
                <span>{branch.address}</span>
              </p>
              <p className="mt-2 text-sm text-slate-500">
                + {weekly} more prayer {weekly === 1 ? 'meeting' : 'meetings'} every week and month
              </p>
              <div className="mt-auto pt-5 flex items-center gap-5 text-sm">
                <a
                  href={branchUrl(branch)}
                  className="relative z-10 inline-flex items-center gap-1 font-semibold text-jgm-red hover:underline underline-offset-4"
                >
                  All timings <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only"> for Jesus Gospel Church {branch.place}</span>
                </a>
                <a
                  href={mapsLink(branch)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-jgm-navy hover:underline underline-offset-4"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" /> Directions
                  <span className="sr-only"> to {branch.place} church (opens Google Maps)</span>
                </a>
              </div>
            </div>
          </article>
        );
      })}

      {showWelcome && (
        <aside className="border border-dashed border-jgm-navy/30 rounded-[4px] p-8 flex flex-col justify-center md:col-span-2 lg:col-span-1">
          <p className="font-telugu text-xl text-jgm-red">అందరికీ స్వాగతం</p>
          <h3 className="mt-2 font-serif text-2xl font-bold text-jgm-navy">Everyone is welcome</h3>
          <p className="mt-3 text-slate-600">
            New to Jesus Gospel Church? Call us and we will gladly help you find the nearest branch and meeting time.
          </p>
          <a href="/contact/" className="btn-primary mt-6 self-start">
            Contact Us
          </a>
        </aside>
      )}
    </div>
  );
}
