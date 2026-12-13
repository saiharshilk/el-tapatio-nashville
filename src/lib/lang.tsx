import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { dict, type Dict, type Lang } from '../content/i18n';

const KEY = 'el-tapatio-lang';

function readStored(): Lang {
  try {
    const v = window.localStorage.getItem(KEY);
    if (v === 'en' || v === 'es') return v;
  } catch {
    /* storage blocked — fall back to default */
  }
  return 'en';
}

interface Ctx {
  lang: Lang;
  t: Dict;
  setLang: (l: Lang) => void;
  toggle: () => void;
}

const LangContext = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStored);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'es' ? 'es-MX' : 'en';
  }, [lang]);

  const value = useMemo<Ctx>(
    () => ({ lang, t: dict[lang], setLang, toggle: () => setLang(lang === 'en' ? 'es' : 'en') }),
    [lang, setLang],
  );
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const c = useContext(LangContext);
  if (!c) throw new Error('useLang must be used inside LangProvider');
  return c;
}
