import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#branches', label: 'Branches' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#events', label: 'Events' },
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

          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`relative px-4 py-2 font-medium transition-colors after:absolute after:left-4 after:right-4 after:-bottom-0.5 after:h-0.5 after:bg-jgm-red after:scale-x-0 hover:after:scale-x-100 after:transition-transform ${
                  scrolled ? 'text-jgm-navy hover:text-jgm-red' : 'text-white hover:text-jgm-gold'
                }`}
              >
                {l.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className={`md:hidden p-2 rounded-md ${scrolled || isOpen ? 'text-jgm-navy' : 'text-white'}`}
          >
            {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-slate-100 px-4 pb-4">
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
        </div>
      )}
    </nav>
  );
}
