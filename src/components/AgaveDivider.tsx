import { agaveLeaves } from '../lib/agave';

/** Thin row of radiating agave silhouettes — section divider / footer border. */
export function AgaveDivider({ className = '', tone = 'agave' }: { className?: string; tone?: 'agave' | 'barro' }) {
  const stroke = tone === 'agave' ? 'var(--agave)' : 'var(--barro)';
  const plants = [80, 260, 440, 600, 760, 940, 1120];
  return (
    <svg className={className} viewBox="0 0 1200 70" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <path d="M0 69.5 H1200" stroke={stroke} strokeWidth="1" opacity="0.6" />
      {plants.map((x, i) => (
        <path
          key={i}
          d={agaveLeaves({ cx: x, cy: 69, count: i % 2 ? 7 : 9, length: i % 3 === 0 ? 58 : 42, spread: 150, width: 0.08 }).join(' ')}
          fill="none"
          stroke={stroke}
          strokeWidth="1.1"
          opacity="0.75"
        />
      ))}
    </svg>
  );
}
