import { business } from "@/lib/business";

type LogoProps = { className?: string; mark?: boolean };

/**
 * Tier-3 logo — wordmark + bespoke berry-sprig SVG. Brand is consumer/playful so
 * a small graphical mark earns its place.
 */
export default function Logo({ className = "", mark = true }: LogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 leading-none ${className}`}
      aria-label={business.name}
    >
      {mark && (
        <svg
          aria-hidden
          width="26"
          height="26"
          viewBox="0 0 26 26"
          className="flex-none"
        >
          {/* stem */}
          <path d="M 13 24 C 13 18 9 14 6 12" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" className="text-ink" />
          <path d="M 13 24 C 13 18 17 14 20 12" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" className="text-ink" />
          {/* leaf */}
          <path d="M 10 16 C 8 14 7 12 9 10 C 11 12 11 14 10 16 Z" fill="currentColor" className="text-sage" />
          {/* berries */}
          <circle cx="6" cy="10" r="3" fill="currentColor" className="text-accent" />
          <circle cx="20" cy="10" r="3" fill="currentColor" className="text-accent" />
          <circle cx="13" cy="5" r="3" fill="currentColor" className="text-accent" />
        </svg>
      )}
      <span className="font-serif text-[1.65rem] md:text-[1.75rem] leading-none text-ink">
        {business.name.toLowerCase()}
      </span>
    </span>
  );
}
