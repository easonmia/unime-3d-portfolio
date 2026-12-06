import { useLanguage } from '../../i18n/language';
// 未知 URL 提供明确恢复入口，不渲染空白页。
import { ButtonLink } from '../../components/ui/ButtonLink';
import styles from './PlaceholderPage.module.scss';

export function NotFoundPage() {
  const { t } = useLanguage();
  return (
    <div className={styles.page}>
      <p className={styles.eyebrow}>404 / A quiet corner</p>
      <h1 className={styles.title}>{t('这里还没有房间')}</h1>
      <p className={styles.description}>{t('这个地址没有对应的页面，我们回到熟悉的地方吧。')}</p>
      <div className={styles.actions}>
        <ButtonLink to="/">{t('回到首页')}</ButtonLink>
      </div>
    </div>
  );
}
