import { useRef } from 'react';
import type { Locale } from '../../i18n/language';
import { readerCopy } from './copy';
import styles from './ResourceReader.module.scss';

export type ReaderTab = 'preview' | 'readme' | 'notes';
const tabs: readonly ReaderTab[] = ['preview', 'readme', 'notes'];
export function ReaderTabs({
  active,
  onChange,
  locale,
}: {
  active: ReaderTab;
  onChange: (tab: ReaderTab) => void;
  locale: Locale;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <div
      role="tablist"
      aria-label={locale === 'en' ? 'Resource details' : '资源内容'}
      className={styles.tabs}
    >
      {tabs.map((tab, index) => (
        <button
          key={tab}
          ref={(el) => {
            refs.current[index] = el;
          }}
          type="button"
          role="tab"
          id={`resource-tab-${tab}`}
          aria-controls="resource-panel"
          aria-selected={active === tab}
          tabIndex={active === tab ? 0 : -1}
          onClick={() => onChange(tab)}
          onKeyDown={(event) => {
            let next: number;
            if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
            else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
            else if (event.key === 'Home') next = 0;
            else if (event.key === 'End') next = tabs.length - 1;
            else return;
            event.preventDefault();
            const value = tabs[next];
            if (value) onChange(value);
            refs.current[next]?.focus();
          }}
        >
          {readerCopy[locale][tab]}
        </button>
      ))}
    </div>
  );
}
