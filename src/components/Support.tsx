import { HeartHandshake, Phone, Smartphone } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { contact, phonepeQr, tel } from '../data/site';

const steps = [
  'Open PhonePe, Google Pay, Paytm or any UPI app',
  'Scan the QR code',
  'Enter the amount and pay to PERAM SUNDARA RAO',
];

export default function Support() {
  return (
    <section id="support" className="py-20 bg-jgm-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Give"
          title="Support the Ministry"
          subtitle="Your tithes and offerings support the work of the gospel, the five branches and the new church building."
        />

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="mx-auto w-full max-w-xs rounded-3xl bg-white p-4 shadow-2xl ring-4 ring-jgm-red/10">
            <img src={phonepeQr} alt="UPI QR code for Peram Sundara Rao" className="w-full rounded-2xl" />
          </div>

          <div>
            <h3 className="flex items-center gap-2 font-serif text-2xl font-bold text-jgm-navy">
              <Smartphone className="h-6 w-6 text-jgm-red" /> Give by UPI
            </h3>
            <ol className="mt-5 space-y-3">
              {steps.map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  <span className="h-8 w-8 shrink-0 grid place-items-center rounded-full bg-jgm-red font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="text-slate-700">{s}</span>
                </li>
              ))}
            </ol>

            <div className="mt-8 rounded-2xl bg-white p-5 shadow">
              <p className="flex items-center gap-2 font-semibold text-jgm-navy">
                <HeartHandshake className="h-5 w-5 text-jgm-red" /> For other ways to give, please call:
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {contact.phones.map((p) => (
                  <a
                    key={p}
                    href={tel(p)}
                    className="inline-flex items-center gap-2 rounded-full bg-jgm-blue px-4 py-2 text-sm font-semibold text-white hover:bg-jgm-navy"
                  >
                    <Phone className="h-4 w-4" /> {p}
                  </a>
                ))}
              </div>
            </div>

            <p className="mt-6 font-serif italic text-slate-600">
              “God loveth a cheerful giver.” <span className="not-italic text-jgm-red font-semibold">2 Corinthians 9:7</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
