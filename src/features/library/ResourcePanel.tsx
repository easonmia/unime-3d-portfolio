import type { LibraryResource } from '../../data/resources';
import type { Locale } from '../../i18n/language';
import type { ReaderTab } from './ReaderTabs';
import styles from './ResourceReader.module.scss';

export function ResourcePanel({
  resource,
  tab,
  locale,
}: {
  resource: LibraryResource;
  tab: ReaderTab;
  locale: Locale;
}) {
  return (
    <div
      className={styles.panel}
      id="resource-panel"
      role="tabpanel"
      aria-labelledby={`resource-tab-${tab}`}
      tabIndex={0}
    >
      {tab === 'preview' ? (
        <>
          <p className={styles.eyebrow}>UNIME NAIL</p>
          <h2>{resource.title}</h2>
          <p>{resource.description[locale]}</p>
          {resource.images && <p className={styles.note}>{resource.images.note[locale]}</p>}
        </>
      ) : (
        resource[tab].map((section, index) => (
          <section key={index} className={styles.story}>
            <h2>{section.heading[locale]}</h2>
            {section.body && <p>{section.body[locale]}</p>}
            {section.points && (
              <ul>
                {section.points.map((point, i) => (
                  <li key={i}>{point[locale]}</li>
                ))}
              </ul>
            )}
          </section>
        ))
      )}
    </div>
  );
}
