import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  LanguageContext,
  languageStorageKey,
  readLanguage,
  translate,
  type Locale,
} from './language';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, updateLocale] = useState<Locale>(readLanguage);
  const setLocale = useCallback((next: Locale) => {
    updateLocale(next);
    try {
      localStorage.setItem(languageStorageKey, next);
    } catch {
      // Preference persistence is optional; switching still works for this visit.
    }
  }, []);
  const t = useCallback((text: string) => translate(text, locale), [locale]);
  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);
  useEffect(() => {
    document.documentElement.lang = locale === 'en' ? 'en' : 'zh-CN';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        locale === 'en'
          ? 'Unime Website Studio: a personal creative space. Explore projects, Shopify resources and everyday interests.'
          : 'Unime Website Studio，一个逐步搭建中的个人创作空间。浏览作品、资源与日常。',
      );
  }, [locale]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
