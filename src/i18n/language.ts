import { createContext, useContext } from 'react';
import { english } from './english';

export type Locale = 'en' | 'zh';
export const languageStorageKey = 'my-digital-room.language';

export function translate(text: string, locale: Locale): string {
  return locale === 'en' && Object.hasOwn(english, text) ? (english[text] ?? text) : text;
}

export function readLanguage(): Locale {
  try {
    return localStorage.getItem(languageStorageKey) === 'zh' ? 'zh' : 'en';
  } catch {
    // Storage can be blocked; the English-first experience must remain usable.
    return 'en';
  }
}

interface Language {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (text: string) => string;
}
export const LanguageContext = createContext<Language>({
  locale: 'en',
  setLocale: () => {},
  t: (text) => translate(text, 'en'),
});
export function useLanguage() {
  return useContext(LanguageContext);
}
