/** Original Tonalá-style fine-line border: petatillo hatch, birds, flowers and a rabbit. */
export function TileFrame({ variant = 0 }: { variant?: number }) {
  const ink = ['#2148a6', '#8a4524', '#2c5658'][variant % 3];
  const flower = (x: number, y: number, r = 7) => (
    <g transform={`translate(${x} ${y})`} fill="none" stroke={ink} strokeWidth="1">
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cx="0" cy={-r} rx={r * 0.38} ry={r * 0.7} transform={`rotate(${a})`} />
      ))}
      <circle r={r * 0.28} fill={ink} />
    </g>
  );
  const bird = (x: number, y: number, flip = false) => (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} fill="none" stroke={ink} strokeWidth="1" strokeLinecap="round">
      <path d="M-14 2 C-8 -8 6 -8 12 -2 L18 -4 L13 1 C8 8 -6 8 -14 2 Z" />
      <path d="M-4 -2 C0 -12 8 -14 10 -10" />
      <circle cx="9" cy="-3" r="0.9" fill={ink} />
      <path d="M-14 2 L-22 -2 M-14 2 L-22 5" />
    </g>
  );
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`hatch-${variant}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 2.5h5M2.5 0v5" stroke={ink} strokeWidth="0.5" opacity="0.5" />
        </pattern>
      </defs>
      <rect x="6" y="6" width="388" height="288" rx="14" fill="none" stroke={ink} strokeWidth="1.5" />
      <rect x="12" y="12" width="376" height="276" rx="10" fill="none" stroke={`url(#hatch-${variant})`} strokeWidth="8" />
      <rect x="18" y="18" width="364" height="264" rx="8" fill="none" stroke={ink} strokeWidth="0.75" />
      {flower(30, 30)}
      {flower(370, 270)}
      {variant % 2 === 0 ? bird(352, 36, true) : bird(48, 266)}
      {variant % 2 === 0 ? flower(30, 270, 5) : flower(370, 30, 5)}
    </svg>
  );
}
