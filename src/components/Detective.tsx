import { useId } from "react";

/**
 * The mascot: a detective whose eyes are covered by a glowing redaction bar.
 * Original artwork, drawn as plain SVG for the dark hero.
 */
export function Detective({ className }: { className?: string }) {
  const id = useId();
  const coat = `url(#${id}-coat)`;
  const face = `url(#${id}-face)`;

  return (
    <svg viewBox="0 0 360 400" className={className} role="img" aria-label="A detective with a redaction bar over the eyes">
      <defs>
        <linearGradient id={`${id}-coat`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#3b382e" />
          <stop offset="1" stopColor="#1a1812" />
        </linearGradient>
        <linearGradient id={`${id}-face`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0e7d2" />
          <stop offset="1" stopColor="#d3c6a9" />
        </linearGradient>
        <filter id={`${id}-glow`} x="-30%" y="-150%" width="160%" height="400%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      {/* shoulders */}
      <path d="M30 400C34 330 80 300 132 284c18 16 38 22 48 22s30-6 48-22c52 16 98 46 102 116z" fill={coat} />
      <path d="M228 284c52 16 98 46 102 116" fill="none" stroke="#ffe45c" strokeOpacity="0.28" strokeWidth="2" />

      {/* neck and face */}
      <path d="M158 246h44v48c-10 10-34 10-44 0z" fill="#c4b697" />
      <path d="M124 150s-2 50 4 72c8 30 32 48 52 48s44-18 52-48c6-22 4-72 4-72z" fill={face} />
      <path d="M124 150h112c0 12 0 20-1 28-35-10-75-10-110 0-1-8-1-16-1-28z" fill="#000" fillOpacity="0.2" />
      <path d="M168 240c8 5 20 5 28-2" fill="none" stroke="#3b382e" strokeWidth="3" strokeLinecap="round" />

      {/* upturned collar */}
      <path d="M152 258c-16-6-32-14-46-26-2 38 16 80 44 112 8-16 20-32 30-40-12-14-22-30-28-46z" fill="#2a2820" />
      <path d="M208 258c16-6 32-14 46-26 2 38-16 80-44 112-8-16-20-32-30-40 12-14 22-30 28-46z" fill="#24221b" />

      {/* hat, tipped slightly */}
      <g transform="rotate(-4 180 150)">
        <path d="M118 146c-8-50 8-88 38-92 12-2 18 6 24 8 6-2 12-10 24-8 30 4 46 42 38 92z" fill={coat} />
        <path d="M117 126c33 10 93 10 126 0l-1 20c-32 8-92 8-124 0z" fill="#0f0e0a" />
        <path d="M52 150c28-18 78-10 128-8 50-2 100-10 128 8 8 6-8 20-40 22-38 6-138 6-176 0-32-2-48-16-40-22z" fill={coat} />
        <path d="M204 54c30 4 46 42 38 92" fill="none" stroke="#ffe45c" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* the redaction bar, with a soft glow behind it */}
      <g transform="rotate(-4 180 150)">
        <rect x="100" y="173" width="160" height="28" rx="8" fill="#ffe45c" opacity="0.55" filter={`url(#${id}-glow)`} />
        <rect x="96" y="172" width="168" height="30" rx="8" fill="#ffe45c" />
      </g>
    </svg>
  );
}
