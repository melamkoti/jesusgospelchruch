import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import Img from './Img';
import { logo } from '../data/site';
import { navLinks } from '../data/nav';


export default function Navbar({ path }: { path: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || isOpen;
  const isActive = (href: string) => path === href || (href !== '/' && path.startsWith(href));

  return (
    <nav
      aria-label="Main"
      className={`fixed w-full z-50 transition-colors duration-300 ${solid ? 'bg-jgm-paper border-b border-jgm-rule' : 'bg-transparent border-b border-white/10'}`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-jgm-navy">
        Skip to content
      </a>

      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="/" className="flex items-center gap-3" aria-label="Jesus Gospel Ministries – home">
            <Img
              photo={logo}
              alt="Jesus Gospel Ministries logo"
              sizes="56px"
              priority
              className="h-12 w-12 rounded-full object-cover bg-white"
            />
            <span className="leading-tight">
              <span className={`block text-lg sm:text-xl font-serif font-bold ${solid ? 'text-jgm-navy' : 'text-white'}`}>
                Jesus Gospel Ministries
              </span>
              <span className={`block font-telugu text-sm ${solid ? 'text-jgm-red' : 'text-jgm-gold'}`}>నిత్యజీవము</span>
            </span>
          </a>

          <div className="hidden xl:flex items-center">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? 'page' : undefined}
                className={`relative px-3 py-2 text-[15px] font-medium transition-colors after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-px after:bg-current after:transition-transform ${
                  isActive(l.href) ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                } ${solid ? 'text-jgm-navy hover:text-jgm-red' : 'text-white/85 hover:text-white'}`}
              >
                {l.label}
              </a>
            ))}
            <a href="/#support" className="ml-3 rounded-[3px] bg-jgm-red px-4 py-2 text-sm font-semibold text-white hover:bg-jgm-red-dark">
              Give
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className={`xl:hidden p-2 rounded-md ${solid ? 'text-jgm-navy' : 'text-white'}`}
          >
            {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div id="mobile-menu" className="xl:hidden border-t border-jgm-rule px-4 pb-4 max-h-[calc(100vh-6rem)] overflow-y-auto">
          {[{ href: '/', label: 'Home' }, ...navLinks, { href: '/bible-messages/', label: 'Bible Messages' }].map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) && l.href !== '/' ? 'page' : undefined}
              className="block px-3 py-3 font-medium text-jgm-navy border-l-2 border-transparent hover:border-jgm-red hover:text-jgm-red aria-[current=page]:border-jgm-red aria-[current=page]:text-jgm-red"
            >
              {l.label}
            </a>
          ))}
          <a href="/#support" className="mt-3 block rounded-[3px] bg-jgm-red px-4 py-3 text-center font-semibold text-white">
            Give / Support the Ministry
          </a>
        </div>
      )}
    </nav>
  );
}
