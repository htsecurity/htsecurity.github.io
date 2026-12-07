import { getDictionary, type Locale } from "@/lib/i18n";

type TechMarqueeProps = {
  locale?: Locale;
};

export function TechMarquee({ locale = "es" }: TechMarqueeProps) {
  const technologies = getDictionary(locale).marquee;
  const repeated = [...technologies, ...technologies];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/8 bg-signal py-4 text-[#0e1b3d]"
    >
      <div className="marquee-track flex items-center">
        {repeated.map((technology, index) => (
          <div key={`${technology}-${index}`} className="flex items-center">
            <span className="eyebrow px-7 text-[0.66rem] font-medium">
              {technology}
            </span>
            <span className="size-2.5 rounded-[3px] bg-current" />
          </div>
        ))}
      </div>
    </div>
  );
}