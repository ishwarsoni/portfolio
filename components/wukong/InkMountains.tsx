/**
 * Original ink-wash mountain landscape, drawn as inline SVG.
 * No game artwork, no photo, no copied asset — layered ridges in warm
 * charcoal tones with a single gold sun. Pure decoration.
 */
export default function InkMountains({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 340"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <radialGradient id="wk-sun-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C9A227" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#C9A227" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#C9A227" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wk-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F2EDE3" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#F2EDE3" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* gold sun + glow, upper right */}
      <circle cx="1120" cy="86" r="120" fill="url(#wk-sun-glow)" />
      <circle cx="1120" cy="86" r="42" fill="#C9A227" opacity="0.9" />
      <circle cx="1120" cy="86" r="42" fill="none" stroke="#E8C96A" strokeWidth="1.5" opacity="0.6" />

      {/* far ridge */}
      <path
        d="M0 210 L120 150 L210 190 L320 120 L430 185 L540 140 L660 200 L780 130 L900 190 L1010 145 L1130 200 L1250 155 L1360 195 L1440 165 L1440 340 L0 340 Z"
        fill="#1E1A13"
        opacity="0.85"
      />
      {/* mist band */}
      <rect x="0" y="200" width="1440" height="70" fill="url(#wk-mist)" />
      {/* mid ridge */}
      <path
        d="M0 260 L140 200 L260 245 L400 185 L540 250 L700 205 L850 255 L1000 210 L1150 258 L1300 215 L1440 250 L1440 340 L0 340 Z"
        fill="#14110D"
      />
      {/* near ridge */}
      <path
        d="M0 300 L180 250 L360 295 L560 245 L760 300 L960 252 L1160 298 L1320 262 L1440 292 L1440 340 L0 340 Z"
        fill="#0A0908"
      />
    </svg>
  );
}
