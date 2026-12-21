export type Crumb = { name: string; path: string };

type Props = {
  title: string;
  te?: string;
  intro?: string;
  crumbs: Crumb[];
};

/** Plain ink-coloured page banner with the page's single <h1> and visible breadcrumbs (mirrors BreadcrumbList schema). */
export default function PageHeader({ title, te, intro, crumbs }: Props) {
  return (
    <header className="bg-jgm-navy pt-32 pb-12 text-white border-b-4 border-jgm-red">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i < crumbs.length - 1 ? (
                  <a href={c.path} className="hover:text-white underline-offset-2 hover:underline">
                    {c.name}
                  </a>
                ) : (
                  <span aria-current="page" className="text-white/90">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-5 font-serif text-[2.1rem] sm:text-5xl font-bold leading-[1.15] max-w-4xl">{title}</h1>
        {te && <p className="mt-3 font-telugu text-lg text-jgm-gold">{te}</p>}
        {intro && <p className="mt-4 max-w-2xl text-lg text-white/75 leading-relaxed">{intro}</p>}
      </div>
    </header>
  );
}
