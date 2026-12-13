import { business } from '../content/business';
import { useLang } from '../lib/lang';
import { AgaveDivider } from './AgaveDivider';
import { Logo } from './Logo';

export function Footer() {
  const { t } = useLang();
  const social = Object.entries(business.social).filter(([, url]) => !!url);
  return (
    <footer className="relative bg-noche-3 pb-28 pt-4 md:pb-12" style={{ background: 'var(--noche-3)' }}>
      <AgaveDivider className="h-14 w-full" tone="barro" />
      <div className="wrap mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Logo size={72} />
          <p className="text-cal">
            {/* Exact NAP — matches Google character-for-character */}
            {business.name} · {business.address.nap} ·{' '}
            <a href={business.phone.tel} className="underline decoration-brasa underline-offset-4">
              {business.phone.display}
            </a>
          </p>
        </div>
        {social.length > 0 && (
          <ul className="flex gap-4">
            {social.map(([k, url]) => (
              <li key={k}>
                <a href={url} target="_blank" rel="noopener" className="capitalize text-cal underline">{k}</a>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="wrap mt-6 space-y-1 text-sm text-muted">
        <p>
          <a href={business.links.googleMaps} target="_blank" rel="noopener" className="underline underline-offset-4">
            {t.footer.source}
          </a>{' '}
          · {t.footer.rights}
        </p>
        {!business.isApprovedByOwner && <p>{t.footer.concept}</p>}
      </div>
    </footer>
  );
}
