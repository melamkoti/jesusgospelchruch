import type { ReactNode } from 'react';
import SectionHeading from './SectionHeading';

type Props = {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  tone?: 'white' | 'cream' | 'dark';
  children: ReactNode;
  narrow?: boolean;
};

export default function Section({ id, eyebrow, title, subtitle, tone = 'white', children, narrow }: Props) {
  const bg = tone === 'dark' ? 'bg-jgm-navy' : tone === 'cream' ? 'bg-jgm-cream' : 'bg-jgm-paper';
  return (
    <section id={id} className={`py-12 sm:py-20 ${bg}`}>
      <div className={`mx-auto px-5 sm:px-6 lg:px-8 ${narrow ? 'max-w-4xl' : 'max-w-6xl'}`}>
        {title && <SectionHeading eyebrow={eyebrow ?? ''} title={title} subtitle={subtitle} light={tone === 'dark'} />}
        {children}
      </div>
    </section>
  );
}

export function MoreLink({ href, children, light }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <p className="mt-8">
      <a
        href={href}
        className={`group inline-flex items-center gap-2 font-semibold underline decoration-1 underline-offset-4 ${
          light ? 'text-white decoration-white/40 hover:decoration-white' : 'text-jgm-red decoration-jgm-red/40 hover:decoration-jgm-red'
        }`}
      >
        {children}
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </a>
    </p>
  );
}
