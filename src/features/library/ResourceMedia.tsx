import type { LibraryResource } from '../../data/resources';
import { useLanguage } from '../../i18n/language';
import { readerCopy } from './copy';
import styles from './ResourceReader.module.scss';

export function ResourceMedia({
  resource,
  device = 'desktop',
}: {
  resource: LibraryResource;
  device?: 'desktop' | 'mobile';
}) {
  const { locale } = useLanguage();
  const c = readerCopy[locale];
  return resource.images ? (
    <figure className={styles.artwork} data-device={device}>
      <img src={resource.images[device]} alt={resource.images.alt[locale]} decoding="async" />
      <figcaption>{resource.images.label[locale]}</figcaption>
    </figure>
  ) : (
    <div className={styles.mediaMissing}>
      <span className={styles.eyebrow}>PREVIEW</span>
      <p>{c.previewPending}</p>
      <small>{c.previewPendingNote}</small>
    </div>
  );
}
