import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { resources } from '../../data/resources';
import type { LibraryCategory } from '../../data/library/types';
import { libraryRepositoryUrl, menuTitles } from '../../data/library/config';
import { useLanguage } from '../../i18n/language';
import { readerCopy } from './copy';
import { ResourceMedia } from './ResourceMedia';
import readerStyles from './ResourceReader.module.scss';
import styles from './ResourceMenu.module.scss';

export function ResourceMenu({
  category,
  spatial,
  onClose,
}: {
  category: LibraryCategory;
  spatial: boolean;
  onClose: () => void;
}) {
  const { locale } = useLanguage();
  const c = readerCopy[locale];
  const items = resources.filter((item) => item.category === category);
  const [featuredSlug, setFeatured] = useState(items[0]?.slug);
  const featured = items.find((item) => item.slug === featuredSlug) ?? items[0];
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, []);
  return (
    <article
      className={readerStyles.reader}
      data-spatial={spatial}
      aria-labelledby="resource-title"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
          onClose();
        }
      }}
    >
      <header className={readerStyles.top}>
        <Link to="/library">Library</Link>
        <button type="button" onClick={onClose}>
          {c.backShelf} ×
        </button>
      </header>
      <div className={readerStyles.pages}>
        <section className={styles.indexPage}>
          <p className={readerStyles.eyebrow}>UNIME NAIL · LIBRARY</p>
          <h1 id="resource-title" ref={heading} tabIndex={-1}>
            {menuTitles[category][locale]}
          </h1>
          <p className={styles.intro}>{c.menuIntro}</p>
          <nav
            className={styles.index}
            aria-label={
              category === 'sections'
                ? 'Section index'
                : category === 'components'
                  ? 'Component index'
                  : 'Resource index'
            }
          >
            {items.map((item, index) => (
              <Link
                to={`/library/${item.slug}`}
                key={item.slug}
                aria-label={`${locale === 'en' ? 'Open' : '打开'} ${item.title}`}
                data-featured={featured === item}
                onPointerEnter={() => setFeatured(item.slug)}
                onFocus={() => setFeatured(item.slug)}
              >
                <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.summary[locale]}</p>
                  {!item.featured && (
                    <small>
                      {locale === 'en'
                        ? 'Development record · preview pending'
                        : '开发记录 · 预览待补充'}
                    </small>
                  )}
                </div>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </nav>
          {!items.length && <p>{c.empty}</p>}
          <a className={styles.github} href={libraryRepositoryUrl} target="_blank" rel="noreferrer">
            {c.github} ↗
          </a>
        </section>
        {featured && (
          <section
            className={styles.featured}
            aria-label={locale === 'en' ? 'Selected resource preview' : '当前条目预览'}
          >
            <ResourceMedia resource={featured} />
            <h2>{featured.title}</h2>
            <p>{featured.description[locale]}</p>
            <Link className={styles.open} to={`/library/${featured.slug}`}>
              {c.selected} →
            </Link>
          </section>
        )}
      </div>
    </article>
  );
}
