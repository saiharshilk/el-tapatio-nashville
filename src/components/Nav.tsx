import { useEffect, useState } from 'react';
import { business } from '../content/business';
import { dict } from '../content/i18n';
import { useLang } from '../lib/lang';
import { OrderButton } from './Actions';
import { Logo } from './Logo';
import { BagIcon, PhoneIcon, PinIcon } from './icons';

const LINKS = [
  { href: '#menu', key: 'menu' },
  { href: '#nosotros', key: 'about' },
  { href: '#visitanos', key: 'visit' },
  { href: '#resenas', key: 'reviews' },
] as const;

export function Nav() {
  const { t, lang, toggle } = useLang();
  const other = lang === 'en' ? 'es' : 'en';
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? 'border-b border-[var(--line)] bg-[rgb(12_17_28/0.82)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="wrap flex h-[72px] items-center gap-4">
        <a href="#top" className="flex items-center gap-3 no-underline" aria-label={`${business.name} — inicio / home`}>
          <Logo size={48} title="" />
          <span className="display hidden text-2xl sm:block">{business.name}</span>
        </a>
        <nav aria-label={t.nav.primary} className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-7">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="group flex flex-col items-center leading-tight no-underline">
                  {/* the other language on top, current language underneath */}
                  <span lang={other} className="display text-lg text-cal group-hover:text-brasa">
                    {dict[other].nav[l.key]}
                  </span>
                  <span className="text-xs text-muted">{t.nav[l.key]}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          onClick={toggle}
          className="ml-auto flex h-11 min-w-11 items-center justify-center rounded-full border border-[var(--line)] px-3 text-sm font-semibold tracking-wider text-cal hover:border-cal lg:ml-2"
          aria-label={t.langToggleLabel}
        >
          <span aria-hidden="true">
            <span className={lang === 'en' ? 'text-brasa' : 'text-muted'}>EN</span>
            <span className="mx-1 text-muted">/</span>
            <span className={lang === 'es' ? 'text-brasa' : 'text-muted'}>ES</span>
          </span>
        </button>
        <OrderButton className="hidden md:inline-flex" />
      </div>
    </header>
  );
}

export function MobileBar() {
  const { t } = useLang();
  const item = 'flex flex-1 flex-col items-center justify-center gap-1 py-2 text-xs font-semibold uppercase tracking-wide no-underline min-h-[56px]';
  return (
    <nav
      aria-label={t.mobileBar}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-[rgb(12_17_28/0.92)] pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <div className="flex">
        <a href={business.phone.tel} className={`${item} text-cal`}>
          <PhoneIcon />
          {t.call}
        </a>
        <a href={business.links.directions} target="_blank" rel="noopener" className={`${item} border-x border-[var(--line)] text-cal`}>
          <PinIcon />
          {t.directionsShort}
        </a>
        <a href={business.links.order} target="_blank" rel="noopener" className={`${item} bg-brasa text-noche`} aria-label={`${t.orderLong} ${t.newTab}`}>
          <BagIcon />
          {t.orderShort}
        </a>
      </div>
    </nav>
  );
}
