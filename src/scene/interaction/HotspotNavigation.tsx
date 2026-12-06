import { useLanguage } from '../../i18n/language';
import { hotspotIds, hotspots, type HotspotId } from './hotspots';
import styles from './HotspotNavigation.module.scss';

export function HotspotNavigation({
  onActivate,
  spatial = false,
}: {
  onActivate: (id: HotspotId) => void;
  spatial?: boolean;
}) {
  const { t } = useLanguage();
  return (
    <details className={styles.navigation}>
      <summary>{t('浏览房间物件')}</summary>
      <p>{t('也可以使用这些按钮，打开与房间物件相同的内容。')}</p>
      <div className={styles.items} role="group" aria-label={t('房间物件入口')}>
        {hotspotIds.map((id) => (
          <button
            key={id}
            type="button"
            aria-haspopup={spatial ? undefined : 'dialog'}
            onClick={() => onActivate(id)}
          >
            {t(hotspots[id].label)}
            <span aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
    </details>
  );
}
