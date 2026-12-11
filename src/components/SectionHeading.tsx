interface SectionHeadingProps {
  kicker?: string;
  title: string;
  desc?: string;
  align?: 'center' | 'start';
}

export default function SectionHeading({ kicker, title, desc, align = 'center' }: SectionHeadingProps) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-right';
  return (
    <div className={`max-w-2xl ${alignCls}`}>
      {kicker && (
        <span className="inline-block bg-brand/20 text-ink text-xs font-bold rounded-full px-4 py-1.5 mb-4">
          {kicker}
        </span>
      )}
      <h2 className="text-2xl sm:text-4xl font-extrabold">{title}</h2>
      {desc && <p className="mt-3 text-steel leading-8">{desc}</p>}
    </div>
  );
}
