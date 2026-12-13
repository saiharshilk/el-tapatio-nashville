import { useLang } from '../lib/lang';
import { SectionHead } from './Actions';
import { AgaveDivider } from './AgaveDivider';
import { Reveal } from './Reveal';

export function About() {
  const { t } = useLang();
  return (
    <section id="nosotros" aria-labelledby="about-title" className="relative overflow-hidden py-24 md:py-32">
      <AgaveDivider className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full opacity-30" />
      <div className="wrap grid gap-12 md:grid-cols-[1.3fr_1fr] md:items-start">
        <div>
          <SectionHead id="about-title" kicker={t.about.kicker} title={t.about.title} />
          {t.about.body.map((p) => (
            <p key={p.slice(0, 20)} className="mb-5 max-w-2xl text-lg text-cal">
              {p}
            </p>
          ))}
        </div>
        <Reveal>
          <aside aria-labelledby="que-es" className="glass p-7 md:mt-16">
            <h3 id="que-es" lang="es" className="serif text-3xl font-semibold italic text-cal">
              {t.about.whatTitle}
            </h3>
            <p lang="en" className="mb-4 text-sm uppercase tracking-widest text-[var(--agave-light)]">
              {t.about.whatSub}
            </p>
            <p className="serif text-lg leading-relaxed text-cal">{t.about.whatBody}</p>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
