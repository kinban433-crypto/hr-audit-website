type LogoProps = {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
};

/**
 * HR AUDIT — crafted monogram in the site's teal/navy palette.
 * Path-only intertwined HR with the Emerald Green palette: #1F7A63 → #0F3D31 → #081C2D.
 */
export default function Logo({ variant = "dark", compact = false, className = "" }: LogoProps) {
  const gradientId = variant === "light" ? "hr-bronze-light" : "hr-bronze-dark";
  const wordColor = variant === "light" ? "#FFFFFF" : "#081C2D";
  const wordmark = "Fraunces, Georgia, serif";

  return (
    <span className={`inline-flex shrink-0 items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 132 72"
        className="h-full w-auto shrink-0"
        role="img"
        aria-label="HR AUDIT"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1F7A63" />
            <stop offset="45%" stopColor="#0F3D31" />
            <stop offset="100%" stopColor="#081C2D" />
          </linearGradient>
        </defs>
        <g fill={`url(#${gradientId})`}>
          {/* H — slab-serif stems and crossbar */}
          <path d="M4 10h24v6h-9v40h9v6H4v-6h9V16H4z" />
          <path d="M42 10h24v6h-9v40h9v6H42v-6h9V16h-9z" />
          <path d="M19 31h32v10H19z" />

          {/* R — bowl shares the H's right stem, then steps forward */}
          <path fillRule="evenodd" d="M64 10h26c14 0 22 7 22 17s-8 17-22 17H82v8h-12V10zm12 10v14h12c6 0 9-3 9-7s-3-7-9-7z" />
          {/* R leg with a serif foot */}
          <path d="M92 42h13l17 22h-13l-17-19z" />
          <path d="M106 60h19v6h-19z" />
        </g>
        {/* Interlacing highlight where the letters cross */}
        <path
          d="M20 34 C 44 30, 66 30, 86 35"
          fill="none"
          stroke="#1F7A63"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.75"
        />
      </svg>

      {!compact && (
        <span
          className="whitespace-nowrap text-[24px] font-bold leading-none tracking-[0.06em]"
          style={{ fontFamily: wordmark, color: wordColor }}
        >
          HR AUDIT
        </span>
      )}
    </span>
  );
}
