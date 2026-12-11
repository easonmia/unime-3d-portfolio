import { useState } from 'react';
import type { LibraryResource } from '../../data/resources';
import { useLanguage } from '../../i18n/language';
import { ResourceMedia } from './ResourceMedia';
import styles from './ResourceReader.module.scss';

export function ResourceGallery({ resource }: { resource: LibraryResource }) {
  const { locale } = useLanguage();
  const [index, setIndex] = useState(0);
  const assets = resource.media ?? [];
  return (
    <>
      <ResourceMedia resource={resource} asset={assets[index]} />
      {assets.length > 1 && (
        <div
          className={styles.devices}
          role="group"
          aria-label={locale === 'en' ? 'Preview images' : '预览图片'}
        >
          {assets.map((asset, i) => (
            <button
              key={asset.src}
              type="button"
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              {asset.title[locale]}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
