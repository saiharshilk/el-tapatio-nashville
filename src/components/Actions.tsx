import { business } from '../content/business';
import { useLang } from '../lib/lang';
import { BagIcon, ExternalIcon, PhoneIcon, PinIcon, StarIcon } from './icons';

/** Order online — Google lists this link; ownership unconfirmed so the label says where it goes. */
export function OrderButton({ long = false, className = '' }: { long?: boolean; className?: string }) {
  const { t } = useLang();
  const label = long || !business.orderLinkConfirmed ? t.orderLong : t.order;
  return (
    <a href={business.links.order} target="_blank" rel="noopener" className={`btn btn-ember ${className}`} aria-label={`${label} ${t.newTab}`}>
      <BagIcon />
      <span>{long ? t.orderLong : t.order}</span>
      <ExternalIcon />
    </a>
  );
}

export function CallButton({ className = '' }: { className?: string }) {
  const { t } = useLang();
  return (
    <a href={business.phone.tel} className={`btn btn-glass ${className}`}>
      <PhoneIcon />
      <span>{t.callNumber(business.phone.display)}</span>
    </a>
  );
}

export function DirectionsButton({ className = '' }: { className?: string }) {
  const { t } = useLang();
  return (
    <a href={business.links.directions} target="_blank" rel="noopener" className={`btn btn-glass ${className}`} aria-label={`${t.directions} ${t.newTab}`}>
      <PinIcon />
      <span>{t.directions}</span>
    </a>
  );
}

export function RatingBadge({ className = '' }: { className?: string }) {
  const { t, lang } = useLang();
  const r = business.rating;
  const asOf = lang === 'es' ? r.asOfEs : r.asOf;
  return (
    <a
      href={business.links.googleMaps}
      target="_blank"
      rel="noopener"
      aria-label={t.ratingAria(r.value, r.count, asOf)}
      className={`inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[rgb(12_17_28/0.7)] px-4 py-2 text-sm text-cal no-underline backdrop-blur hover:border-cal ${className}`}
    >
      <StarIcon className="text-brasa" />
      <span>{t.rating(r.value, r.count, asOf)}</span>
    </a>
  );
}

/** Bilingual heading: kicker in the other language, title in the current one. */
export function SectionHead({ kicker, title, id }: { kicker: string; title: string; id?: string }) {
  const { lang } = useLang();
  return (
    <header className="mb-10">
      <p className="kicker" lang={lang === 'en' ? 'es' : 'en'}>{kicker}</p>
      <h2 id={id} className="display mt-2 text-[clamp(2.4rem,7vw,4.75rem)] text-cal">{title}</h2>
    </header>
  );
}
