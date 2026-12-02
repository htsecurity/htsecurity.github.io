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
      className="relative overflow-hidden border-y border-white/8 bg-acid py-4 text-[#11140d]"
    >
      <div className="marquee-track flex items-center">
        {repeated.map((technology, index) => (
          <div key={`${technology}-${index}`} className="flex items-center">
            <span className="eyebrow px-7 text-[0.66rem] font-medium">
              {technology}
            </span>
            <svg className="size-4" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 1C10.8 6.2 13.8 9.2 19 10C13.8 10.8 10.8 13.8 10 19C9.2 13.8 6.2 10.8 1 10C6.2 9.2 9.2 6.2 10 1Z"
                fill="currentColor"
              />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}