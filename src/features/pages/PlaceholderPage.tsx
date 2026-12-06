import { useLanguage } from '../../i18n/language';
// 基础路由的诚实占位页；真实业务界面留给对应里程碑。
import type { PageDefinition } from '../../data/pages';
import { ButtonLink } from '../../components/ui/ButtonLink';
import { Panel } from '../../components/ui/Panel';
import styles from './PlaceholderPage.module.scss';

export function PlaceholderPage({ page }: { page: PageDefinition }) {
  const { t } = useLanguage();
  return (
    <div className={styles.page}>
      <p className={styles.eyebrow}>{page.eyebrow}</p>
      <h1 className={styles.title}>{t(page.title)}</h1>
      <p className={styles.description}>{t(page.description)}</p>
      <Panel className={styles.panel} aria-labelledby="page-status">
        <span className={styles.number} aria-hidden="true">
          {page.index}.
        </span>
        <h2 id="page-status" className={styles.status}>
          {t(page.status)}
        </h2>
        <p className={styles.detail}>{t(page.detail)}</p>
        <p className={styles.footnote}>{t('这个角落，正在慢慢布置。')}</p>
      </Panel>
      <div className={styles.actions}>
        <ButtonLink to="/" variant="outline">
          <span aria-hidden="true">←</span> {t('回到房间')}{' '}
        </ButtonLink>
      </div>
    </div>
  );
}
