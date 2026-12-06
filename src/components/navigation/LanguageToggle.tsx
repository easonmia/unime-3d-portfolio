import { useLanguage } from '../../i18n/language';
import styles from './LanguageToggle.module.scss';

export function LanguageToggle() {
  const { locale, setLocale } = useLanguage();
  return (
    <button
      type="button"
      className={styles.toggle}
      aria-label={locale === 'en' ? 'Switch to Chinese' : 'Switch to English'}
      onClick={() => setLocale(locale === 'en' ? 'zh' : 'en')}
    >
      <span lang="en" data-active={locale === 'en'}>
        EN
      </span>
      <span className={styles.divider} aria-hidden="true">
        /
      </span>
      <span lang="zh-CN" data-active={locale === 'zh'}>
        中文
      </span>
    </button>
  );
}
