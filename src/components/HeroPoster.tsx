import { agaveLeaves } from '../lib/agave';

/** Static SVG stand-in for the 3D scene: shows instantly, and stays if WebGL is unavailable. */
export function HeroPoster() {
  const rows = [
    { y: 640, n: 9, len: 130, op: 0.95, col: '#2c5658' },
    { y: 560, n: 11, len: 90, op: 0.7, col: '#3d7071' },
    { y: 500, n: 14, len: 60, op: 0.5, col: '#4f8a8b' },
  ];
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 720" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="hp-moon" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff4e2" />
          <stop offset="0.35" stopColor="#fff4e2" />
          <stop offset="0.4" stopColor="#8fa9ec" stopOpacity="0.35" />
          <stop offset="1" stopColor="#2148a6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c111c" />
          <stop offset="0.7" stopColor="#141c30" />
          <stop offset="1" stopColor="#1c1a19" />
        </linearGradient>
        <radialGradient id="hp-ember" cx="0.3" cy="1" r="0.6">
          <stop offset="0" stopColor="#ff6b2c" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ff6b2c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1440" height="720" fill="url(#hp-sky)" />
      <circle cx="1120" cy="170" r="150" fill="url(#hp-moon)" />
      <rect width="1440" height="720" fill="url(#hp-ember)" />
      {rows.map((r, ri) =>
        Array.from({ length: r.n }, (_, i) => {
          const x = (i + (ri % 2) * 0.5) * (1440 / (r.n - 1));
          return agaveLeaves({ cx: x, cy: r.y, count: 9, length: r.len, spread: 160, width: 0.09 }).map((d, j) => (
            <path key={`${ri}-${i}-${j}`} d={d} fill={r.col} opacity={r.op} />
          ));
        }),
      )}
      <rect y="640" width="1440" height="80" fill="#0f0c0b" />
    </svg>
  );
}
