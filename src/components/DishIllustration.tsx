import type { FeaturedDish } from '../content/business';

/**
 * Original fine-line illustrations — stand-ins until the owner supplies photos.
 * Drawn in a Tonalá-plate line style; not photos of El Tapatío's food.
 */

const C = {
  line: '#F3E9DA',
  barro: '#e39a6e',
  ember: '#ff6b2c',
  glass: '#8fa9ec',
  agave: '#8cc3c3',
  lime: '#c6d84a',
};

function Plate() {
  return (
    <g fill="none">
      <ellipse cx="100" cy="104" rx="84" ry="24" stroke={C.barro} strokeWidth="1.4" />
      <ellipse cx="100" cy="104" rx="70" ry="18" stroke={C.barro} strokeWidth="0.8" strokeDasharray="1.5 3.5" />
    </g>
  );
}

function Steam({ x = 100, y = 40 }: { x?: number; y?: number }) {
  return (
    <g fill="none" stroke={C.line} strokeWidth="1.2" strokeLinecap="round" opacity="0.7" className="steam">
      <path d={`M${x - 14} ${y} q-6 -8 0 -16 q6 -8 0 -16`} />
      <path d={`M${x} ${y - 4} q-6 -8 0 -16 q6 -8 0 -16`} />
      <path d={`M${x + 14} ${y} q-6 -8 0 -16 q6 -8 0 -16`} />
    </g>
  );
}

const arts: Record<FeaturedDish['art'], JSX.Element> = {
  grill: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* embers */}
      <path d="M30 122 q20 -10 40 0 t40 0 t40 0 t20 -2" stroke={C.ember} strokeWidth="1.5" />
      {[44, 70, 98, 126, 152].map((x, i) => (
        <circle key={x} cx={x} cy={128 - (i % 2) * 3} r="2.2" fill={C.ember} stroke="none" />
      ))}
      {/* grate */}
      <path d="M24 100 H176" stroke={C.line} strokeWidth="1.6" />
      {[36, 56, 76, 96, 116, 136, 156].map((x) => (
        <path key={x} d={`M${x} 92 L${x + 6} 108`} stroke={C.line} strokeWidth="1" opacity="0.6" />
      ))}
      {/* half chicken, grill marks */}
      <path d="M58 92 C52 70 72 48 102 50 C130 52 148 68 142 88 C138 96 70 98 58 92 Z" stroke={C.line} strokeWidth="1.6" />
      <path d="M142 80 C152 76 160 70 160 62 C164 58 170 60 168 66 C172 70 166 74 162 72 C158 80 150 86 142 88" stroke={C.line} strokeWidth="1.4" />
      {[78, 96, 114, 130].map((x) => (
        <path key={x} d={`M${x - 6} 86 L${x + 8} 58`} stroke={C.barro} strokeWidth="2.2" />
      ))}
      {/* sparks */}
      <circle cx="40" cy="60" r="1.5" fill={C.ember} stroke="none" className="spark" />
      <circle cx="168" cy="40" r="1.2" fill={C.ember} stroke="none" className="spark" />
      <circle cx="30" cy="36" r="1" fill={C.ember} stroke="none" className="spark" />
    </g>
  ),
  birria: (
    <g fill="none" strokeLinecap="round">
      <Steam x={100} y={50} />
      {/* clay bowl */}
      <path d="M40 70 H160 C158 100 136 118 100 118 C64 118 42 100 40 70 Z" stroke={C.line} strokeWidth="1.6" />
      <ellipse cx="100" cy="70" rx="60" ry="10" stroke={C.line} strokeWidth="1.4" />
      <ellipse cx="100" cy="72" rx="52" ry="6.5" fill={C.ember} opacity="0.35" stroke="none" />
      {/* tonalá band */}
      <path d="M48 88 q13 8 26 0 t26 0 t26 0 t26 0" stroke={C.barro} strokeWidth="1.2" />
      {[56, 82, 108, 134].map((x) => (
        <circle key={x} cx={x + 6} cy={100} r="2" stroke={C.barro} strokeWidth="1" />
      ))}
      {/* onion & cilantro */}
      {[78, 92, 110, 122].map((x, i) => (
        <rect key={x} x={x} y={68 + (i % 2) * 3} width="4" height="4" fill={C.line} stroke="none" opacity="0.9" />
      ))}
      {[84, 100, 116].map((x) => (
        <path key={x} d={`M${x} 71 l3 -3 l3 3`} stroke={C.agave} strokeWidth="1.3" />
      ))}
      <path d="M58 122 H142" stroke={C.barro} strokeWidth="1" opacity="0.6" />
    </g>
  ),
  quesabirria: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <Plate />
      {[56, 100, 144].map((x, i) => (
        <g key={x} transform={`rotate(${(i - 1) * 6} ${x} 96)`}>
          <path d={`M${x - 26} 96 A26 26 0 0 1 ${x + 26} 96 Z`} stroke={C.line} strokeWidth="1.5" />
          <path d={`M${x - 22} 96 q4 6 8 0 q4 8 8 0 q4 6 8 0 q4 7 8 0 q4 5 8 0`} stroke={C.lime} strokeWidth="1.2" opacity="0.85" />
          <path d={`M${x - 18} 84 q6 -10 18 -12`} stroke={C.ember} strokeWidth="1.2" opacity="0.8" />
        </g>
      ))}
      {/* consomé cup */}
      <path d="M150 50 h30 l-4 22 h-22 z" stroke={C.glass} strokeWidth="1.3" />
      <path d="M152 56 h26" stroke={C.ember} strokeWidth="2" opacity="0.6" />
    </g>
  ),
  taco: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <Plate />
      <path d="M34 98 A66 50 0 0 1 166 98" stroke={C.line} strokeWidth="1.8" />
      <path d="M44 98 A56 40 0 0 1 156 98" stroke={C.line} strokeWidth="0.8" strokeDasharray="2 4" />
      {/* filling */}
      <path d="M48 70 q10 -14 22 -6 q10 -14 22 -4 q12 -12 22 -2 q12 -10 22 2 q8 -4 12 6" stroke={C.barro} strokeWidth="1.6" />
      {[60, 76, 94, 112, 130].map((x, i) => (
        <rect key={x} x={x} y={60 - (i % 2) * 6} width="4" height="4" fill={C.line} stroke="none" />
      ))}
      {[68, 104, 122, 140].map((x) => (
        <path key={x} d={`M${x} 58 l3 -4 l3 4`} stroke={C.agave} strokeWidth="1.3" />
      ))}
      {/* lime */}
      <path d="M150 112 a14 14 0 0 1 26 -4 z" stroke={C.lime} strokeWidth="1.4" />
    </g>
  ),
  carnitas: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* copper cazo */}
      <path d="M30 66 H170 C168 100 140 120 100 120 C60 120 32 100 30 66 Z" stroke={C.barro} strokeWidth="1.8" />
      <path d="M20 66 H30 M170 66 H180" stroke={C.barro} strokeWidth="3" />
      <ellipse cx="100" cy="66" rx="70" ry="10" stroke={C.barro} strokeWidth="1.2" />
      {/* chunks */}
      {[
        [64, 56],
        [84, 50],
        [104, 54],
        [124, 49],
        [140, 56],
        [76, 62],
        [118, 62],
      ].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} l10 -4 l8 6 l-4 9 l-11 1 z`} stroke={C.line} strokeWidth="1.3" />
      ))}
      <path d="M40 130 q20 -8 40 0 t40 0 t40 0" stroke={C.ember} strokeWidth="1.3" />
    </g>
  ),
  quesadilla: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <Plate />
      <path d="M36 100 A64 44 0 0 1 164 100 Z" stroke={C.line} strokeWidth="1.8" />
      <path d="M100 100 L100 56" stroke={C.line} strokeWidth="1.2" />
      {/* char marks */}
      {[56, 76, 124, 144].map((x) => (
        <path key={x} d={`M${x} 90 l8 -14`} stroke={C.barro} strokeWidth="2" />
      ))}
      {/* chorizo + cheese edge */}
      {[48, 64, 82, 118, 136, 152].map((x, i) => (
        <circle key={x} cx={x} cy={100 + (i % 2) * 2} r="3" fill={C.ember} stroke="none" opacity="0.85" />
      ))}
      <path d="M44 102 q6 6 12 0 q6 8 12 0 q6 6 12 0 M120 102 q6 6 12 0 q6 8 12 0 q6 6 12 0" stroke={C.lime} strokeWidth="1.2" />
    </g>
  ),
  coctel: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* goblet */}
      <path d="M58 28 H142 L132 90 C128 104 72 104 68 90 Z" stroke={C.glass} strokeWidth="1.6" />
      <path d="M100 104 V124 M76 128 H124" stroke={C.glass} strokeWidth="1.6" />
      <path d="M62 44 H138 L130 88 C126 98 74 98 70 88 Z" fill={C.ember} opacity="0.22" stroke="none" />
      {/* shrimp */}
      {[
        [84, 60],
        [112, 56],
        [98, 76],
      ].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} a10 10 0 1 1 10 10 q-4 0 -6 -3`} stroke={C.barro} strokeWidth="1.8" />
      ))}
      {/* avocado cubes */}
      {[78, 120].map((x) => (
        <rect key={x} x={x} y={82} width="6" height="6" stroke={C.agave} strokeWidth="1.2" />
      ))}
      {/* lime on rim + bubbles */}
      <path d="M134 28 a14 14 0 0 1 22 -10 z" stroke={C.lime} strokeWidth="1.4" />
      <circle cx="66" cy="22" r="1.6" stroke={C.glass} strokeWidth="1" />
      <circle cx="146" cy="44" r="1.2" stroke={C.glass} strokeWidth="1" />
    </g>
  ),
  michelada: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* tall glass with chile rim */}
      <path d="M64 24 H136 L128 124 H72 Z" stroke={C.glass} strokeWidth="1.6" />
      <path d="M64 24 H136 L135 34 H65 Z" fill={C.ember} opacity="0.55" stroke="none" />
      {[70, 80, 90, 100, 110, 120, 130].map((x, i) => (
        <circle key={x} cx={x} cy={36 + (i % 2) * 2} r="1.4" fill={C.ember} stroke="none" />
      ))}
      <path d="M67 46 H133 L128 120 H72 Z" fill={C.barro} opacity="0.28" stroke="none" />
      {/* bubbles */}
      {[
        [86, 104],
        [96, 88],
        [110, 98],
        [104, 70],
        [90, 60],
        [116, 76],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.5 + (i % 3) * 0.6} stroke={C.line} strokeWidth="1" opacity="0.8" />
      ))}
      {/* lime */}
      <path d="M128 24 a16 16 0 0 1 26 -12 z" stroke={C.lime} strokeWidth="1.4" />
      <path d="M134 22 l10 -8" stroke={C.lime} strokeWidth="0.8" />
    </g>
  ),
  horchata: (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* blown-glass cup with cobalt rim */}
      <path d="M62 30 C60 70 64 110 76 124 H124 C136 110 140 70 138 30" stroke={C.line} strokeWidth="1.5" />
      <path d="M60 30 H140" stroke={C.glass} strokeWidth="4" />
      <path d="M66 50 C66 84 70 110 80 120 H120 C130 110 134 84 134 50 Z" fill={C.line} opacity="0.22" stroke="none" />
      {/* ice */}
      <rect x="80" y="54" width="14" height="12" rx="2" stroke={C.glass} strokeWidth="1.1" transform="rotate(-10 87 60)" />
      <rect x="104" y="60" width="14" height="12" rx="2" stroke={C.glass} strokeWidth="1.1" transform="rotate(12 111 66)" />
      {/* cinnamon */}
      <path d="M112 12 L126 46 M118 10 L132 44" stroke={C.barro} strokeWidth="2.2" />
      {/* bubbles in glass */}
      {[
        [74, 92],
        [124, 98],
        [96, 104],
        [86, 80],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.6} stroke={C.glass} strokeWidth="1" />
      ))}
    </g>
  ),
};

export function DishIllustration({ art, className = '' }: { art: FeaturedDish['art']; className?: string }) {
  return (
    <svg viewBox="0 0 200 140" className={className} aria-hidden="true" focusable="false">
      {arts[art]}
    </svg>
  );
}
