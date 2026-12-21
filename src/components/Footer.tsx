import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import Img from './Img';
import { contact, tel, branches, branchUrl, logo } from '../data/site';

export default function Footer() {
  return (
    <footer className="bg-jgm-navy text-white border-t-4 border-jgm-red">

      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-10">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <Img photo={logo} alt="Jesus Gospel Ministries logo" sizes="64px" className="h-14 w-14 rounded-full object-cover bg-white" />
              <div>
                <p className="font-serif text-lg font-bold text-white leading-tight">Jesus Gospel</p>
                <p className="font-serif text-lg italic text-white/70 leading-tight">Ministries</p>
              </div>
            </div>
            <p className="mt-5 font-telugu text-lg text-jgm-gold">నిత్యజీవము</p>
            <p className="mt-2 text-sm text-white/60 leading-relaxed">
              A Telugu Christian gospel ministry with five churches in Palnadu District, Andhra Pradesh.
            </p>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50 mb-4">Contact Us</h2>
            <address className="not-italic space-y-3 text-[15px] text-white/75">
              <p className="font-semibold text-white">{contact.bishop}</p>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-white/40 shrink-0 mt-0.5" />
                <p>
                  {contact.addressLines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </p>
              </div>
              {contact.phones.map((p) => (
                <a key={p} href={tel(p)} className="flex items-center gap-3 hover:text-white">
                  <Phone className="h-4 w-4 text-white/40" /> {p}
                </a>
              ))}
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 hover:text-white">
                <Mail className="h-4 w-4 text-white/40" /> {contact.email}
              </a>
            </address>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50 mb-4">Quick Links</h2>
            <ul className="space-y-2.5 text-[15px] text-white/75">
              {[
                ['/about/', 'About Jesus Gospel Ministries'],
                ['/bishop-peram-sundara-rao/', 'Bishop Peram Sundara Rao'],
                ['/service-timings/', 'Worship & Prayer Timings'],
                ['/events/', 'Events & Gospel Meetings'],
                ['/bible-messages/', 'Bible Messages'],
                ['/gallery/', 'Photo Gallery'],
                ['/church-construction/', 'Church Construction'],
                ['/#support', 'Support the Ministry'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="hover:text-white hover:underline underline-offset-2">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50 mb-4">Our Churches</h2>
            <ul className="space-y-2.5 text-[15px] text-white/75">
              {branches.map((b) => (
                <li key={b.slug}>
                  <a href={branchUrl(b)} className="hover:text-white hover:underline underline-offset-2">
                    Church in {b.place}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50 mb-4">Connect With Us</h2>
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[3px] bg-[#1a8d4a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#12703a]"
              >
                <MessageCircle className="h-5 w-5" /> WhatsApp
              </a>
              <a
                href={tel(contact.phones[0])}
                className="inline-flex items-center gap-2 rounded-[3px] border border-white/25 px-4 py-2 text-sm font-semibold hover:bg-white hover:text-jgm-navy"
              >
                <Phone className="h-5 w-5" /> Call
              </a>
            </div>
            <p className="mt-6 font-serif italic text-white/65 text-[15px] leading-relaxed">
              “Go ye into all the world, and preach the gospel to every creature.”
              <span className="block not-italic text-sm text-white/45 mt-1">— Mark 16:15</span>
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 text-sm text-white/50 flex flex-col sm:flex-row sm:justify-between gap-1">
          <p>&copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> Jesus Gospel Ministries. All rights reserved.</p>
          <p>
            Website designed by <span className="text-white/80">Melam Koti</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
