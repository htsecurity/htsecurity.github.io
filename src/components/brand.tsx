import { getDictionary, type Locale } from "@/lib/i18n";

type BrandProps = {
  className?: string;
  compact?: boolean;
  locale?: Locale;
};

export function BrandMark({ className = "" }: { className?: string }) {
  // The "ht" monogram, drawn from Atkinson Hyperlegible Next ExtraBold outlines.
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 512 512"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="512" height="512" rx="123" fill="#FFC21A" />
      <g fill="#0E1B3D" transform="translate(71 394.7) scale(0.3919 -0.3919)">
        <path d="M51 0V708H216V432Q227 450 248.5 468.0Q270 486 301.0 498.5Q332 511 369 511Q430 511 467.0 489.0Q504 467 521.0 424.0Q538 381 538 318V0H373V283Q373 318 365.5 340.5Q358 363 342.5 374.0Q327 385 302 385Q256 385 236.0 351.0Q216 317 216 252V0Z" />
        <path transform="translate(530 0)" d="M263 0Q199 0 161.0 11.0Q123 22 106.5 52.5Q90 83 90 143V371H8V496H90V620H255V496H363V371H255V188Q255 154 269.5 143.5Q284 133 321 133H363V0Z" />
      </g>
    </svg>
  );
}

export function Brand({
  className = "",
  compact = false,
  locale = "es",
}: BrandProps) {
  const t = getDictionary(locale);

  return (
    <a
      href="#inicio"
      aria-label={t.brand.homeAria}
      className={`group inline-flex min-h-11 items-center gap-3 ${className}`}
    >
      <BrandMark className="size-9 transition-transform duration-300 group-hover:-translate-y-0.5" />
      {!compact && (
        <span className="text-[1.05rem] font-semibold tracking-[-0.04em]">
          htsecurity<span className="text-signal">.</span>
        </span>
      )}
    </a>
  );
}

export function GitHubIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.23c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.29-5.27-5.72 0-1.26.45-2.3 1.19-3.11-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.19a10.9 10.9 0 0 1 5.78 0c2.2-1.5 3.17-1.19 3.17-1.19.63 1.59.23 2.77.11 3.06.74.81 1.19 1.85 1.19 3.11 0 4.44-2.71 5.42-5.29 5.71.42.36.79 1.06.79 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
    </svg>
  );
}