import { getDictionary, type Locale } from "@/lib/i18n";

type BrandProps = {
  className?: string;
  compact?: boolean;
  locale?: Locale;
};

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="40" height="40" rx="12" fill="#C8FF3D" />
      <path
        d="M20 7C21.7 14.1 25.9 18.3 33 20C25.9 21.7 21.7 25.9 20 33C18.3 25.9 14.1 21.7 7 20C14.1 18.3 18.3 14.1 20 7Z"
        fill="#10120D"
      />
      <circle cx="20" cy="20" r="3.2" fill="#C8FF3D" />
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
      <BrandMark className="size-9 transition-transform duration-500 group-hover:rotate-45" />
      {!compact && (
        <span className="text-[1.05rem] font-semibold tracking-[-0.04em]">
          htsecurity<span className="text-acid">.</span>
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