import { business, menu } from '../content/business';
import { useLang } from '../lib/lang';
import { OrderButton, SectionHead } from './Actions';
import { PhoneIcon } from './icons';

export function MenuSection() {
  const { t, lang } = useLang();
  const filled = menu.filter((c) => c.items.length > 0);
  return (
    <section id="menu" aria-labelledby="menu-title" className="relative py-24 md:py-32">
      <div className="wrap">
        <SectionHead id="menu-title" kicker={t.menu.kicker} title={t.menu.title} />
        <div className="glass grid gap-8 p-7 md:grid-cols-[1.4fr_1fr] md:items-center md:p-12">
          <p className="serif text-[clamp(1.3rem,2.6vw,1.75rem)] leading-snug text-cal">{t.menu.body}</p>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <OrderButton long className="w-full whitespace-normal text-center md:w-auto" />
            <a href={business.phone.tel} className="inline-flex items-center gap-2 text-lg text-cal underline decoration-brasa underline-offset-4">
              <PhoneIcon />
              <span>
                {t.menu.or} {business.phone.display}
              </span>
            </a>
          </div>
        </div>

        {/* Renders only once the owner adds items to business.ts */}
        {filled.length > 0 && (
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {filled.map((cat) => (
              <div key={cat.key}>
                <h3 className="display mb-4 text-3xl text-brasa">{lang === 'es' ? cat.nameEs : cat.nameEn}</h3>
                <ul className="divide-y divide-[var(--line)]">
                  {cat.items.map((it) => (
                    <li key={it.nameEs} className="flex items-baseline justify-between gap-4 py-3">
                      <div>
                        <p lang="es" className="serif text-xl text-cal">{it.nameEs}</p>
                        {lang === 'en' && <p className="text-sm text-muted">{it.descriptionEn ?? it.nameEn}</p>}
                        {lang === 'es' && it.descriptionEs && <p className="text-sm text-muted">{it.descriptionEs}</p>}
                      </div>
                      {typeof it.price === 'number' && <span className="font-semibold text-cal">${it.price.toFixed(2)}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
