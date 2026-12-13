import { useLang } from '../lib/lang';

/** The single neon element on the site. Text is real text; the glow is decoration only. */
export function NeonSign({ className = '' }: { className?: string }) {
  const { lang } = useLang();
  return (
    <div
      className={`inline-flex flex-col items-center rounded-2xl border-2 border-[rgb(255_107_44/0.55)] bg-[rgb(12_17_28/0.55)] px-5 py-3 shadow-[0_0_30px_rgb(255_107_44/0.25),inset_0_0_20px_rgb(255_107_44/0.15)] ${className}`}
    >
      <span lang="es" className="neon-text text-[clamp(1.3rem,3.6vw,2rem)] leading-none tracking-wider">
        ABIERTO TARDE
      </span>
      <span lang="en" className="neon-text-cool mt-1 text-[clamp(0.8rem,2vw,1.05rem)] leading-none tracking-[0.2em]">
        OPEN LATE
      </span>
      <span className="sr-only">{lang === 'es' ? '(abierto hasta tarde)' : '(we stay open late)'}</span>
    </div>
  );
}
