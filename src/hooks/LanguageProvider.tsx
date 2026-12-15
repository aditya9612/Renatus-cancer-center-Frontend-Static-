import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { LANGUAGE_PACKS } from '@/data/i18n';
import { LanguageContext } from '@/hooks/useLanguage';
import type { LanguageContextValue } from '@/hooks/useLanguage';
import type { LanguageCode } from '@/types';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<LanguageCode>('en');

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo<LanguageContextValue>(() => {
    const pack = LANGUAGE_PACKS[language];
    return {
      language,
      setLanguage,
      notice: pack.notice,
      t: (key: string, fallback: string) => pack.strings[key] ?? fallback,
    };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
