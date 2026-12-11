import { useState } from 'react';
import type { LibraryResource } from '../../data/resources';
import type { ResourceAsset } from '../../data/library/types';
import { useLanguage } from '../../i18n/language';
import { readerCopy } from './copy';
import styles from './ResourceReader.module.scss';

export function ResourceMedia({
  resource,
  device = 'desktop',
  asset,
}: {
  resource: LibraryResource;
  device?: 'desktop' | 'mobile';
  asset?: ResourceAsset;
}) {
  const { locale } = useLanguage();
  const [failedSrc, setFailedSrc] = useState<string>();
  const selected = asset ?? resource.media?.[device === 'mobile' ? 1 : 0];
  const src = selected?.src ?? resource.images?.[device];
  if (!src || failedSrc === src)
    return (
      <div className={styles.mediaMissing}>
        <span className={styles.eyebrow}>
          {locale === 'en' ? 'DEVELOPMENT RECORD' : '开发记录'}
        </span>
        <p>
          {src
            ? locale === 'en'
              ? 'Image could not load'
              : '图片暂未加载'
            : readerCopy[locale].previewPending}
        </p>
        <small>
          {src
            ? locale === 'en'
              ? 'The documentation and source links remain available.'
              : '仍可阅读说明并查看源码入口。'
            : readerCopy[locale].previewPendingNote}
        </small>
      </div>
    );
  return (
    <figure className={styles.artwork} data-device={device}>
      <img
        src={src}
        alt={selected?.title[locale] ?? resource.images?.alt[locale] ?? resource.title}
        width={selected?.width}
        height={selected?.height}
        decoding="async"
        onError={() => setFailedSrc(src)}
      />
      <figcaption>
        {resource.images?.label[locale]}
        {selected && <> · {selected.title[locale]}</>}
      </figcaption>
      {selected?.note && <p className={styles.note}>{selected.note[locale]}</p>}
      <a href={src} target="_blank" rel="noreferrer">
        {locale === 'en' ? 'Open full image ↗' : '查看完整图片 ↗'}
      </a>
    </figure>
  );
}
