import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'Bishop' },
  { href: '#branches', label: 'Timings' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#events', label: 'Events' },
  { href: '#construction', label: 'Construction' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled || isOpen ? 'bg-white/95 backdrop-blur shadow-md' : 'bg-transparent'
      }`}
    >
      {/* Logo-coloured stripe */}
      <div className="flex h-1">
        <span className="flex-1 bg-jgm-red" />
        <span className="flex-1 bg-jgm-gold" />
        <span className="flex-1 bg-jgm-green" />
        <span className="flex-1 bg-jgm-sky" />
        <span className="flex-1 bg-jgm-blue" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="flex items-center gap-3">
            <img
              src="/jgm-logo.jpg"
              alt="Jesus Gospel Ministries logo"
              className="h-14 w-14 rounded-full object-cover ring-2 ring-jgm-red ring-offset-2 ring-offset-white shadow"
            />
            <div className="leading-tight">
              <span
                className={`block text-lg sm:text-xl font-serif font-extrabold ${
                  scrolled || isOpen ? 'text-jgm-red' : 'text-white'
                }`}
              >
                Jesus Gospel Ministries
              </span>
              <span
                className={`block font-telugu text-sm ${
                  scrolled || isOpen ? 'text-jgm-blue' : 'text-jgm-sky'
                }`}
              >
                నిత్యజీవము
              </span>
            </div>
          </a>

          <div className="hidden xl:flex items-center">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`relative px-3 py-2 text-[15px] font-medium transition-colors after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:bg-jgm-red after:scale-x-0 hover:after:scale-x-100 after:transition-transform ${
                  scrolled ? 'text-jgm-navy hover:text-jgm-red' : 'text-white hover:text-jgm-gold'
                }`}
              >
                {l.label}
              </a>
            ))}
            <a href="#support" className="ml-2 rounded-full bg-jgm-red px-4 py-2 text-sm font-semibold text-white shadow hover:bg-jgm-red-dark">
              Give
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className={`xl:hidden p-2 rounded-md ${scrolled || isOpen ? 'text-jgm-navy' : 'text-white'}`}
          >
            {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="xl:hidden border-t border-slate-100 px-4 pb-4 max-h-[calc(100vh-6rem)] overflow-y-auto">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 font-medium text-jgm-navy border-l-4 border-transparent hover:border-jgm-red hover:text-jgm-red hover:bg-jgm-cream"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#support"
            onClick={() => setIsOpen(false)}
            className="mt-3 block rounded-full bg-jgm-red px-4 py-3 text-center font-semibold text-white"
          >
            Give / Support the Ministry
          </a>
        </div>
      )}
    </nav>
  );
}
