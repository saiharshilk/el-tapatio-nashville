import { useEffect, useRef, useState } from 'react';
import { business } from '../content/business';
import { useLang } from '../lib/lang';
import { DAY_KEYS, formatTime, getOpenStatus } from '../lib/hours';
import { CallButton, DirectionsButton, OrderButton, SectionHead } from './Actions';
import { CopyIcon } from './icons';

function OpenBadge() {
  const { t, lang } = useLang();
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  if (!business.hours) return null; // hours still TODO → no live badge
  const s = getOpenStatus(business.hours, now, business.timezone);
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-1 text-sm">
      <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${s.open ? 'bg-limon' : 'bg-muted'}`} />
      <strong>{s.open ? t.visit.openNow : t.visit.closedNow}</strong>
      <span className="text-muted">
        {s.open ? t.visit.closesAt(formatTime(s.closesAt, lang)) : s.opensAt ? t.visit.opensAt(`${formatTime(s.opensAt, lang)}${s.opensDay ? ` (${t.days[s.opensDay]})` : ''}`) : ''}
      </span>
    </p>
  );
}

function Hours() {
  const { t, lang } = useLang();
  const h = business.hours;
  if (!h) {
    return (
      <div>
        <p className="text-lg text-cal">{t.visit.hoursTodo}</p>
        <p className="mt-2 text-sm text-muted">
          {t.visit.hoursKnown}: {business.hoursKnownFacts.map((f) => f[lang]).join(' · ')}
        </p>
      </div>
    );
  }
  return (
    <table className="w-full text-left text-cal">
      <tbody>
        {DAY_KEYS.map((d) => (
          <tr key={d} className="border-b border-[var(--line)] last:border-0">
            <th scope="row" className="py-1.5 pr-4 font-normal text-muted">{t.days[d]}</th>
            <td className="py-1.5">{h[d] ? `${formatTime(h[d]!.open, lang)} – ${formatTime(h[d]!.close, lang)}` : t.visit.closed}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function MapEmbed() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setShow(true), io.disconnect()), { rootMargin: '200px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative min-h-[340px] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-carbon md:min-h-[460px]">
      {show && (
        <iframe
          title={t.visit.mapTitle}
          src={business.links.mapEmbed}
          className="absolute inset-0 h-full w-full [filter:invert(0.9)_hue-rotate(185deg)_saturate(0.7)_brightness(0.95)]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}
    </div>
  );
}

export function Visit() {
  const { t } = useLang();
  const [copyMsg, setCopyMsg] = useState('');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(business.address.nap);
      setCopyMsg(t.visit.copied);
    } catch {
      setCopyMsg(t.visit.copyFailed);
    }
    window.setTimeout(() => setCopyMsg(''), 2500);
  };

  return (
    <section id="visitanos" aria-labelledby="visit-title" className="relative py-24 md:py-32">
      <div className="wrap">
        <SectionHead id="visit-title" kicker={t.visit.kicker} title={t.visit.title} />
        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          <div className="glass space-y-7 p-7 md:p-9">
            <div>
              <h3 className="kicker mb-2">{t.visit.address}</h3>
              <address className="serif text-2xl not-italic text-cal">{business.address.nap}</address>
              <div className="mt-3 flex items-center gap-3">
                <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] px-4 text-sm text-cal hover:border-cal">
                  <CopyIcon />
                  {t.visit.copy}
                </button>
                <span role="status" className="text-sm text-[var(--agave-light)]">{copyMsg}</span>
              </div>
              <p className="mt-3 text-sm text-muted">
                {t.visit.plusCode}: <span className="text-cal">{business.plusCode}</span>
              </p>
            </div>
            <div>
              <h3 className="kicker mb-2">{t.visit.hours}</h3>
              <OpenBadge />
              <Hours />
              {business.busyNote && <p className="mt-3 text-cal">{t.visit.busy}</p>}
            </div>
            <div>
              <h3 className="kicker mb-2">{t.visit.services}</h3>
              <ul className="flex flex-wrap gap-2">
                {business.services.map((s) => (
                  <li key={s} className="chip">{t.services[s]}</li>
                ))}
                <li className="chip">{business.priceRange.label}</li>
              </ul>
            </div>
            <div>
              <h3 className="kicker mb-2">{t.visit.phone}</h3>
              <a href={business.phone.tel} className="display text-4xl text-cal no-underline hover:text-brasa">{business.phone.display}</a>
            </div>
            <div className="flex flex-wrap gap-3">
              <OrderButton />
              <DirectionsButton />
              <CallButton className="sm:hidden" />
            </div>
          </div>
          <MapEmbed />
        </div>
      </div>
    </section>
  );
}
