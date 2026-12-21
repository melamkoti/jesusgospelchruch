type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
};

/** Left-aligned heading with the intro set to the right on wide screens, over a hairline rule. */
export default function SectionHeading({ eyebrow, title, subtitle, light }: Props) {
  return (
    <div
      className={`mb-10 pb-6 border-b md:flex md:items-end md:justify-between md:gap-12 ${
        light ? 'border-white/15' : 'border-jgm-rule'
      }`}
    >
      <div>
        {eyebrow && (
          <span className="eyebrow" style={light ? { color: 'var(--jgm-gold)' } : undefined}>
            {eyebrow}
          </span>
        )}
        <h2 className={`section-title mt-2 ${light ? '!text-white' : ''}`}>{title}</h2>
      </div>
      {subtitle && (
        <p className={`mt-3 md:mt-0 md:max-w-md md:text-right text-[15px] leading-relaxed ${light ? 'text-white/70' : 'text-slate-600'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
