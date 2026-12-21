import { HeartHandshake, Phone, Smartphone } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Img from './Img';
import { contact, upiQr, tel } from '../data/site';

const steps = [
  'Open PhonePe, Google Pay, Paytm or any UPI app',
  'Scan the QR code',
  'Enter the amount and complete the payment',
];

export default function Support() {
  return (
    <section id="support" className="py-14 sm:py-20 bg-jgm-cream border-t border-jgm-rule">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Give"
          title="Support the Ministry"
          subtitle="Your tithes and offerings support the work of the gospel, the five branches and the new church building."
        />

        <div className="grid md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-10 md:gap-16 items-start">
          <div className="mx-auto w-full max-w-xs bg-white p-4 border border-jgm-rule">
            <Img photo={upiQr} sizes="320px" className="w-full h-auto" />
          </div>

          <div>
            <h3 className="flex items-center gap-2 font-serif text-2xl font-bold text-jgm-navy">
              <Smartphone className="h-5 w-5 text-jgm-red" aria-hidden="true" /> Give by UPI
            </h3>
            <ol className="mt-5 space-y-3 max-w-lg">
              {steps.map((s, i) => (
                <li key={s} className="flex items-baseline gap-3">
                  <span className="w-6 shrink-0 font-serif text-xl text-jgm-red">
                    {i + 1}.
                  </span>
                  <span className="text-slate-700">{s}</span>
                </li>
              ))}
            </ol>

            <div className="mt-8 border-t border-jgm-rule pt-6">
              <p className="flex items-center gap-2 font-semibold text-jgm-navy">
                <HeartHandshake className="h-5 w-5 text-jgm-red" aria-hidden="true" /> For other ways to give, please call:
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {contact.phones.map((p) => (
                  <a
                    key={p}
                    href={tel(p)}
                    className="inline-flex items-center gap-2 rounded-[3px] border border-jgm-navy/30 px-4 py-2 text-sm font-semibold text-jgm-navy hover:border-jgm-navy"
                  >
                    <Phone className="h-4 w-4" /> {p}
                  </a>
                ))}
              </div>
            </div>

            <p className="mt-6 font-serif italic text-slate-600">
              “God loveth a cheerful giver.” <span className="block mt-1 not-italic text-sm text-jgm-red font-semibold">2 Corinthians 9:7</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
