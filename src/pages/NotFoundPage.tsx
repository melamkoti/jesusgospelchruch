import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import { navLinks } from '../data/nav';

export default function NotFoundPage() {
  return (
    <>
      <PageHeader title="Page not found" intro="Sorry, we couldn’t find that page. It may have moved." crumbs={[{ name: 'Home', path: '/' }, { name: 'Page not found', path: '/404' }]} />
      <Section narrow>
        <h2 className="font-serif text-2xl font-bold text-jgm-navy">Where would you like to go?</h2>
        <ul className="mt-6 grid sm:grid-cols-2 gap-x-8 border-t border-jgm-rule">
          {[{ href: '/', label: 'Home' }, ...navLinks].map((l) => (
            <li key={l.href}>
              <a href={l.href} className="block border-b border-jgm-rule py-3 font-semibold text-jgm-navy hover:text-jgm-red">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
