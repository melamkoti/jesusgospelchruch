type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
};

export default function SectionHeading({ eyebrow, title, subtitle, light }: Props) {
  return (
    <div className="text-center mb-14">
      <span className="eyebrow" style={light ? { color: "var(--jgm-sky)" } : undefined}>
        <span className="h-px w-8 bg-current" />
        {eyebrow}
        <span className="h-px w-8 bg-current" />
      </span>
      <h2 className={`section-title mt-3 ${light ? 'text-white' : ''}`}>{title}</h2>
      {/* Cross divider in logo colours */}
      <div className="flex items-center justify-center gap-3 mt-4">
        <span className="h-1 w-12 rounded-full bg-jgm-sky" />
        <span className="text-jgm-red text-2xl font-serif font-black leading-none">✝</span>
        <span className="h-1 w-12 rounded-full bg-jgm-gold" />
      </div>
      {subtitle && (
        <p className={`mt-4 max-w-2xl mx-auto ${light ? 'text-white/80' : 'text-slate-600'}`}>{subtitle}</p>
      )}
    </div>
  );
}
