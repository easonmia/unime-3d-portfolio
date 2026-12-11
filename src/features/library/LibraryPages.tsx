import { Link } from 'react-router-dom';
import { resources } from '../../data/resources';
import { useLanguage } from '../../i18n/language';
import { readerCopy } from './copy';
import { ResourceTile } from './ResourceTile';
import styles from './LibraryPages.module.scss';
import { libraryRepositoryUrl, menuTitles } from '../../data/library/config';

export function LibraryPage() {
  const { locale } = useLanguage();
  const c = readerCopy[locale];
  return (
    <section className={styles.page}>
      <p className={styles.eyebrow}>THE SHOPIFY SHELF</p>
      <h1>{c.library}</h1>
      <p>{c.intro}</p>
      <a className={styles.back} href={libraryRepositoryUrl} target="_blank" rel="noreferrer">
        {c.github} ↗
      </a>
      {(['sections', 'components', 'snippets', 'docs'] as const).map((category) => {
        const items = resources.filter(
          (resource) => resource.category === category && resource.featured,
        );
        return items.length ? (
          <section key={category} aria-label={category}>
            <p className={styles.category}>
              <Link to={`/library/${category}`}>{menuTitles[category][locale]} →</Link>{' '}
              <span>{String(items.length).padStart(2, '0')}</span>
            </p>
            {items.map((resource) => (
              <ResourceTile key={resource.slug} resource={resource} />
            ))}
          </section>
        ) : null;
      })}
      <section
        aria-label={locale === 'en' ? 'Development records' : '开发记录'}
        className={styles.records}
      >
        <h2>{locale === 'en' ? 'Development records' : '开发记录'}</h2>
        <p>
          {locale === 'en'
            ? 'Source reviewed; visual evidence still being documented.'
            : '已核对源码，视觉材料仍在补充。'}
        </p>
        {resources
          .filter((resource) => !resource.featured)
          .map((resource) => (
            <p key={resource.slug}>
              <Link to={`/library/${resource.slug}`}>{resource.title} →</Link>
            </p>
          ))}
      </section>
      <Link to="/" className={styles.back}>
        {locale === 'en' ? 'Back to the room' : '回到房间'} →
      </Link>
    </section>
  );
}
