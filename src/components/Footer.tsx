import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { contact, tel } from '../data/site';

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-jgm-navy text-white overflow-hidden">
      <div className="absolute inset-0 globe-grid opacity-60" />
      <div className="flex h-1.5 relative">
        <span className="flex-1 bg-jgm-red" />
        <span className="flex-1 bg-jgm-gold" />
        <span className="flex-1 bg-jgm-green" />
        <span className="flex-1 bg-jgm-sky" />
        <span className="flex-1 bg-jgm-blue" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3">
              <img src="/jgm-logo.jpg" alt="JGM logo" className="h-16 w-16 rounded-full ring-4 ring-white/90 object-cover" />
              <div>
                <p className="font-serif text-xl font-extrabold text-white">Jesus Gospel</p>
                <p className="font-serif text-xl font-extrabold text-jgm-red">Ministries</p>
              </div>
            </div>
            <span className="ribbon font-telugu text-lg mt-5">నిత్యజీవము</span>
          </div>

          <div>
            <h3 className="font-serif text-xl font-bold mb-5 border-l-4 border-jgm-red pl-3">Contact Us</h3>
            <div className="space-y-4 text-white/85">
              <p className="font-semibold text-white">{contact.bishop}</p>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-jgm-sky shrink-0 mt-0.5" />
                <p>
                  {contact.addressLines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </p>
              </div>
              {contact.phones.map((p) => (
                <a key={p} href={tel(p)} className="flex items-center gap-3 hover:text-jgm-gold">
                  <Phone className="h-5 w-5 text-jgm-sky" /> {p}
                </a>
              ))}
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 hover:text-jgm-gold">
                <Mail className="h-5 w-5 text-jgm-sky" /> {contact.email}
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-xl font-bold mb-5 border-l-4 border-jgm-gold pl-3">Quick Links</h3>
            <ul className="space-y-2 text-white/85">
              {[
                ['#about', 'Our Bishop'],
                ['#branches', 'Service Timings'],
                ['#achievements', 'Ministry Milestones'],
                ['#gallery', 'Gallery'],
                ['#events', 'Prayer Meetings & Calendar'],
                ['#construction', 'Church Construction'],
                ['#support', 'Support the Ministry'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="hover:text-jgm-gold hover:pl-1 transition-all">
                    ✝ {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl font-bold mb-5 border-l-4 border-jgm-sky pl-3">Connect With Us</h3>
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 font-semibold text-white hover:-translate-y-0.5 transition-transform"
              >
                <MessageCircle className="h-5 w-5" /> WhatsApp
              </a>
              <a
                href={tel(contact.phones[0])}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-semibold hover:bg-jgm-red transition-colors"
              >
                <Phone className="h-5 w-5" /> Call
              </a>
            </div>
            <p className="mt-6 font-serif italic text-white/70">
              “Go ye into all the world, and preach the gospel to every creature.”
              <span className="block not-italic text-sm text-jgm-gold mt-1">— Mark 16:15</span>
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-white/60 space-y-1">
          <p>&copy; {new Date().getFullYear()} Jesus Gospel Ministries. All rights reserved.</p>
          <p>
            Website designed by <span className="font-semibold text-white">Melam Koti</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
