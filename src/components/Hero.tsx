import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { m } from 'framer-motion';
import { business } from '../content/business';
import { useLang } from '../lib/lang';
import { CallButton, DirectionsButton, OrderButton, RatingBadge } from './Actions';
import { HeroPoster } from './HeroPoster';
import { NeonSign } from './NeonSign';

const HeroScene = lazy(() => import('../three/HeroScene'));

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * Loads the 3D scene only after the page is interactive. Desktop: first input or a short
 * idle delay. Phones / low-power devices: first touch or scroll only, to save battery and data.
 */
function useDeferred3D(interactionOnly: boolean) {
  const [go, setGo] = useState(false);
  useEffect(() => {
    if (!hasWebGL()) return;
    let done = false;
    const start = () => {
      if (done) return;
      done = true;
      setGo(true);
      cleanup();
    };
    const evts = ['pointermove', 'pointerdown', 'scroll', 'keydown', 'touchstart'] as const;
    evts.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }));
    const timer = interactionOnly ? 0 : window.setTimeout(start, 3500);
    function cleanup() {
      evts.forEach((e) => window.removeEventListener(e, start));
      window.clearTimeout(timer);
    }
    return cleanup;
  }, [interactionOnly]);
  return go;
}

export function Hero() {
  const { t, lang } = useLang();
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const ref = useRef<HTMLElement>(null);
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lowPower =
    typeof window !== 'undefined' && (window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4);
  const load3D = useDeferred3D(lowPower);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onReady = useCallback(() => setReady(true), []);

  const taglines = [
    { lang: 'es', text: 'Sabor de Jalisco en Nolensville Pike' },
    { lang: 'en', text: 'Jalisco-style Mexican food on Nolensville Pike' },
  ];
  if (lang === 'en') taglines.reverse();

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-28 pt-28 md:items-center md:pb-16">
      <div className="absolute inset-0 -z-10" role="img" aria-label={t.hero.sceneLabel}>
        <HeroPoster />
        {load3D && (
          <div className={`absolute inset-0 transition-opacity duration-[1400ms] ${ready ? 'opacity-100' : 'opacity-0'}`}>
            <Suspense fallback={null}>
              <HeroScene active={inView} reducedMotion={reduced} lowPower={lowPower} onReady={onReady} />
            </Suspense>
          </div>
        )}
        {/* legibility scrim */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(12_17_28/0.88)_0%,rgb(12_17_28/0.55)_45%,rgb(12_17_28/0)_75%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-noche to-transparent" />
      </div>

      <div className="wrap">
        <m.div
          initial={{ y: 18 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="kicker text-[0.85rem]">{t.hero.eyebrow}</p>
          <h1 id="hero-title" className="display mt-3 text-[clamp(4.2rem,17vw,11rem)] leading-[0.85] text-cal [text-shadow:0_4px_40px_rgb(0_0_0/0.5)]">
            {business.name}
          </h1>
          <p className="serif mt-5 text-[clamp(1.25rem,3.2vw,1.9rem)] leading-snug">
            <span lang={taglines[0].lang} className="text-cal">{taglines[0].text}</span>
            <span aria-hidden="true" className="mx-2 text-brasa">·</span>
            <span lang={taglines[1].lang} className="italic text-muted">{taglines[1].text}</span>
          </p>
          <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-base text-muted">
            {[...t.hero.sub, business.priceRange.label].map((s, i) => (
              <span key={s} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" className="text-brasa">·</span>}
                {s}
              </span>
            ))}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <OrderButton />
            <DirectionsButton />
            <CallButton />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <RatingBadge />
          </div>
        </m.div>
      </div>
      <NeonSign className="absolute bottom-[22%] right-[var(--gutter)] hidden rotate-[-4deg] lg:inline-flex" />
    </section>
  );
}
