import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/language';
import type { LibraryResource } from '../../data/resources';
import styles from './LibraryPages.module.scss';
import { readerCopy } from './copy';

export function ResourceTile({ resource }: { resource: LibraryResource }) {
  const { locale } = useLanguage();
  return (
    <Link
      to={`/library/${resource.slug}`}
      className={styles.tile}
      aria-label={`${locale === 'en' ? 'Open' : '打开'} ${resource.title}`}
    >
      {resource.images ? (
        <img
          src={resource.media?.[0]?.thumbnail ?? resource.images.desktop}
          alt=""
          loading="lazy"
          decoding="async"
          width={resource.media?.[0]?.width ?? 1672}
          height={resource.media?.[0]?.height ?? 941}
        />
      ) : (
        <div className={styles.previewMissing}>{readerCopy[locale].previewPending}</div>
      )}
      <div>
        <span className={styles.eyebrow}>{resource.category.toUpperCase()} · UNIME NAIL</span>
        <h2>
          {resource.title} <span aria-hidden="true">↗</span>
        </h2>
        <p>{resource.summary[locale]}</p>
        <ul className={styles.tags} aria-label={locale === 'en' ? 'Technologies' : '技术标签'}>
          {resource.tags?.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        {resource.images && (
          <small className={styles.evidence}>{resource.images.label[locale]}</small>
        )}
      </div>
    </Link>
  );
}
