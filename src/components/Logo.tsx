import { useId } from 'react';
import { agaveLeaves } from '../lib/agave';

/**
 * Round badge like a Tonalá plate: "El Tapatío" lettered around a stylised agave,
 * with fine petatillo cross-hatching. Original artwork.
 */
export function Logo({ size = 56, title = 'El Tapatío' }: { size?: number; title?: string }) {
  const uid = useId().replace(/:/g, '');
  const id = (n: string) => `${n}-${uid}`;
  const leaves = agaveLeaves({ cx: 100, cy: 126, count: 9, length: 52, spread: 150, width: 0.12 });
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })} className="shrink-0">
      <defs>
        <pattern id={id('pet')} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 3h6M3 0v6" stroke="#b5643a" strokeWidth="0.7" opacity="0.55" />
        </pattern>
        <path id={id('top')} d="M 34 100 A 66 66 0 0 1 166 100" />
        <path id={id('bot')} d="M 40 108 A 60 60 0 0 0 160 108" />
        <clipPath id={id('clip')}>
          <circle cx="100" cy="100" r="48" />
        </clipPath>
      </defs>
      {/* plate */}
      <circle cx="100" cy="100" r="97" fill="#F3E9DA" />
      <circle cx="100" cy="100" r="97" fill="none" stroke="#b5643a" strokeWidth="4" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="#2148a6" strokeWidth="1.5" />
      {/* petatillo ring */}
      <circle cx="100" cy="100" r="82" fill="none" stroke={`url(#${id('pet')})`} strokeWidth="10" />
      <circle cx="100" cy="100" r="76.5" fill="none" stroke="#2148a6" strokeWidth="1" />
      <circle cx="100" cy="100" r="48" fill="#121826" />
      {/* agave */}
      <g clipPath={`url(#${id('clip')})`}>
        {leaves.map((d, i) => (
          <path key={i} d={d} fill={i % 2 ? '#4f8a8b' : '#6fa9a9'} stroke="#121826" strokeWidth="0.8" />
        ))}
        <circle cx="132" cy="80" r="7" fill="#F3E9DA" opacity="0.92" />
        <path d="M60 126 h80" stroke="#ff6b2c" strokeWidth="2" />
      </g>
      <circle cx="100" cy="100" r="48" fill="none" stroke="#b5643a" strokeWidth="2" />
      {/* lettering */}
      <text fill="#121826" fontFamily="'Bricolage Grotesque Variable', 'Arial Narrow', sans-serif" fontWeight="800" fontSize="25" letterSpacing="2" style={{ fontStretch: '75%' }}>
        <textPath href={`#${id('top')}`} startOffset="50%" textAnchor="middle">
          EL TAPATÍO
        </textPath>
      </text>
      <text fill="#8a4524" fontFamily="'Bricolage Grotesque Variable', 'Arial Narrow', sans-serif" fontWeight="700" fontSize="11" letterSpacing="3" style={{ fontStretch: '85%' }}>
        <textPath href={`#${id('bot')}`} startOffset="50%" textAnchor="middle">
          · NASHVILLE · TN ·
        </textPath>
      </text>
    </svg>
  );
}
