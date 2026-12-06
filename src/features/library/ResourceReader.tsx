import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { LibraryResource } from '../../data/resources';
import { useLanguage } from '../../i18n/language';
import { ReaderTabs, type ReaderTab } from './ReaderTabs';
import { ResourcePanel } from './ResourcePanel';
import { readerCopy } from './copy';
import styles from './ResourceReader.module.scss';
import { menuTitles } from '../../data/library/config';
import { ResourceMedia } from './ResourceMedia';
import { ProjectLinks } from './ProjectLinks';

// Content is semantic HTML; the scene renders the actual cover and paper behind it.
export function ResourceReader({
  resource,
  spatial,
  onClose,
}: {
  resource: LibraryResource;
  spatial: boolean;
  onClose: () => void;
}) {
  const { locale } = useLanguage();
  const c = readerCopy[locale];
  const category = resource.category.charAt(0).toUpperCase() + resource.category.slice(1);
  const [tab, setTab] = useState<ReaderTab>('preview');
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, []);
  return (
    <article
      className={styles.reader}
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
      <header className={styles.top}>
        <Link to={`/library/${resource.category}`}>Library / {category}</Link>
        <button type="button" onClick={onClose}>
          {locale === 'en'
            ? `Back to ${menuTitles[resource.category].en}`
            : `返回 ${menuTitles[resource.category].zh}`}{' '}
          <span aria-hidden="true">×</span>
        </button>
      </header>
      <div className={styles.pages}>
        <section className={styles.visual} aria-label={c.preview}>
          <p className={styles.eyebrow}>{c.from}</p>
          <h1 id="resource-title" ref={heading} tabIndex={-1}>
            {resource.title}
          </h1>
          <ResourceMedia resource={resource} device={device} />
          {resource.images && (
            <div
              role="group"
              aria-label={locale === 'en' ? 'Artwork format' : '图片画幅'}
              className={styles.devices}
            >
              {(['desktop', 'mobile'] as const).map((value) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={device === value}
                  onClick={() => setDevice(value)}
                >
                  {c[value]}
                </button>
              ))}
            </div>
          )}
          <ProjectLinks projectId={resource.project} />
        </section>
        <section
          className={styles.details}
          aria-label={locale === 'en' ? 'Resource information' : '资源信息'}
        >
          <ReaderTabs active={tab} onChange={setTab} locale={locale} />
          <ResourcePanel resource={resource} tab={tab} locale={locale} />
        </section>
      </div>
    </article>
  );
}
