import { alsoMentioned, featuredDishes } from '../content/business';
import { useLang } from '../lib/lang';
import { SectionHead } from './Actions';
import { DishIllustration } from './DishIllustration';
import { Reveal } from './Reveal';

export function MostOrdered() {
  const { t, lang } = useLang();
  return (
    <section id="lo-mas-pedido" aria-labelledby="mo-title" className="grill-bg noise relative py-24 md:py-32">
      <div className="wrap relative">
        <SectionHead id="mo-title" kicker={t.mostOrdered.kicker} title={t.mostOrdered.title} />
        <p className="-mt-4 mb-12 max-w-2xl text-lg text-muted">{t.mostOrdered.intro}</p>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDishes.map((d, i) => (
            <li key={d.id} className={d.badge ? 'sm:col-span-2 lg:col-span-1 lg:row-span-1' : ''}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[rgb(18_24_38/0.72)] p-5 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[rgb(255_107_44/0.6)]">
                  <div className="relative mb-5 aspect-[10/7] overflow-hidden rounded-[var(--radius)] bg-[radial-gradient(ellipse_at_50%_90%,rgb(255_107_44/0.16),transparent_65%),var(--noche-3)]">
                    {d.photo ? (
                      <img src={`${import.meta.env.BASE_URL}photos/${d.photo}`} alt="" className="h-full w-full object-cover" loading="lazy" />
                    ) : (
                      <>
                        <DishIllustration art={d.art} className="h-full w-full p-4 transition-transform duration-500 group-hover:scale-105" />
                        <span className="absolute bottom-2 right-3 text-[0.7rem] uppercase tracking-widest text-muted">{t.mostOrdered.photoSoon}</span>
                      </>
                    )}
                  </div>
                  {d.badge === 'mostMentioned' && (
                    <p className="mb-2 inline-flex w-fit items-center gap-2 rounded-full bg-brasa px-3 py-1 text-xs font-bold uppercase tracking-wider text-noche">
                      {t.mostOrdered.mostMentioned}
                    </p>
                  )}
                  <h3 lang="es" className="serif text-[1.9rem] font-semibold leading-tight text-cal">
                    {d.nameEs}
                  </h3>
                  <p className="mt-1 text-muted">
                    {lang === 'en' ? (
                      <>
                        {d.nameEn !== d.nameEs && <span className="text-cal">{d.nameEn} · </span>}
                        {d.descriptorEn}
                      </>
                    ) : (
                      <span lang="es">{d.descriptorEs}</span>
                    )}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <h3 className="kicker mb-3">{t.mostOrdered.alsoTitle}</h3>
          <ul className="flex flex-wrap gap-2">
            {alsoMentioned.map((a) => (
              <li key={a.en} className="chip" lang={lang === 'es' ? 'es' : 'en'}>
                {lang === 'es' ? a.es : a.en}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
