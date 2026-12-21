import { Clock, MessageCircle, Phone } from 'lucide-react';
import { contact, tel } from '../data/site';

/** Phones only: the three things visitors most often want, always one tap away. */
export default function MobileActions() {
  const item = 'flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[12px] font-semibold';
  return (
    <nav
      aria-label="Quick actions"
      className="sm:hidden fixed inset-x-0 bottom-0 z-40 flex border-t border-jgm-rule bg-jgm-paper/95 backdrop-blur pb-[env(safe-area-inset-bottom)]"
    >
      <a href={tel(contact.phones[0])} className={`${item} text-jgm-navy`}>
        <Phone className="h-5 w-5" aria-hidden="true" />
        Call
      </a>
      <a
        href={`https://wa.me/${contact.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`${item} border-x border-jgm-rule text-[#12703a]`}
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        WhatsApp
      </a>
      <a href="/service-timings/" className={`${item} text-jgm-red`}>
        <Clock className="h-5 w-5" aria-hidden="true" />
        Timings
      </a>
    </nav>
  );
}
