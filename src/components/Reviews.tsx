import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { business, reviews, type Review } from '../content/business';
import { useLang } from '../lib/lang';
import { RatingBadge, SectionHead } from './Actions';
import { ChevronIcon, ExternalIcon, PauseIcon, PlayIcon } from './icons';
import { TileFrame } from './TileFrame';

/** Splits reviews into pages of `size` so that two reviews from the same person never share a page. */
export function paginate(list: Review[], size: number): Review[][] {
  const pages: Review[][] = [];
  const pool = [...list];
  while (pool.length) {
    const page: Review[] = [];
    for (let i = 0; i < pool.length && page.length < size; ) {
      if (page.some((r) => r.group === pool[i].group)) i++;
      else page.push(pool.splice(i, 1)[0]);
    }
    pages.push(page);
  }
  return pages;
}

function useCols() {
  const [cols, setCols] = useState(1);
  useEffect(() => {
    const mq2 = window.matchMedia('(min-width: 768px)');
    const mq3 = window.matchMedia('(min-width: 1100px)');
    const on = () => setCols(mq3.matches ? 3 : mq2.matches ? 2 : 1);
    on();
    mq2.addEventListener('change', on);
    mq3.addEventListener('change', on);
    return () => {
      mq2.removeEventListener('change', on);
      mq3.removeEventListener('change', on);
    };
  }, []);
  return cols;
}

function attribution(r: Review) {
  return [r.author, r.source, r.date].filter(Boolean).join(', ');
}

export function Reviews() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const cols = useCols();
  const pages = useMemo(() => paginate(reviews, cols), [cols]);
  const [page, setPage] = useState(0);
  const [playing, setPlaying] = useState(!reduce);
  const [hovered, setHovered] = useState(false);
  const idx = page % pages.length;

  useEffect(() => setPage(0), [cols]);
  useEffect(() => {
    if (!playing || hovered) return;
    const id = window.setInterval(() => setPage((p) => (p + 1) % pages.length), 7000);
    return () => window.clearInterval(id);
  }, [playing, hovered, pages.length]);

  const go = (d: number) => setPage((p) => (p + d + pages.length) % pages.length);

  return (
    <section id="resenas" aria-labelledby="rev-title" className="relative bg-carbon py-24 md:py-32">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="rev-title" kicker={t.reviews.kicker} title={t.reviews.title} />
          <div className="mb-10">
            <RatingBadge />
          </div>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={t.reviews.title}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
        >
          <div className="relative min-h-[300px]" aria-live={playing ? 'off' : 'polite'}>
            <AnimatePresence mode="wait" initial={false}>
              <m.ul
                key={`${cols}-${idx}`}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.45 }}
                className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
                aria-label={t.reviews.page(idx + 1, pages.length)}
              >
                {pages[idx].map((r, i) => (
                  <li key={r.id} className="relative">
                    <figure className="relative flex h-full min-h-[260px] flex-col justify-between rounded-[18px] bg-cal px-9 py-10 text-noche shadow-[0_18px_40px_rgb(0_0_0/0.35)]">
                      <TileFrame variant={(idx * 3 + i) % 3} />
                      <blockquote lang="en" className="serif relative text-[1.3rem] leading-snug">
                        “{r.quote}”
                      </blockquote>
                      <figcaption className="relative mt-5 text-sm font-semibold text-[#5a2e17]">— {attribution(r)}</figcaption>
                    </figure>
                  </li>
                ))}
              </m.ul>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => go(-1)} className="btn btn-glass !min-h-11 !px-3" aria-label={t.reviews.prev}>
              <ChevronIcon dir="left" />
            </button>
            <button type="button" onClick={() => go(1)} className="btn btn-glass !min-h-11 !px-3" aria-label={t.reviews.next}>
              <ChevronIcon />
            </button>
            <button type="button" onClick={() => setPlaying((p) => !p)} className="btn btn-glass !min-h-11 !px-3" aria-label={playing ? t.reviews.pause : t.reviews.play}>
              {playing ? <PauseIcon /> : <PlayIcon />}
            </button>
            <p className="ml-2 text-sm text-muted">{t.reviews.page(idx + 1, pages.length)}</p>
            <a
              href={business.links.googleMaps}
              target="_blank"
              rel="noopener"
              className="ml-auto inline-flex items-center gap-2 text-cal underline decoration-brasa underline-offset-4"
            >
              {t.reviews.readAll(business.rating.count)}
              <ExternalIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
