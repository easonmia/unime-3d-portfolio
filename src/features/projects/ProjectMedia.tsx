import { useState } from 'react';
import { projectMediaUrl, publicProjectUrl, type ProjectDefinition } from '../../data/projects';
import { useLanguage } from '../../i18n/language';
import { projectCopy } from './copy';
import styles from './Projects.module.scss';

type View = 'images' | 'video' | 'website';
const views: readonly View[] = ['images', 'video', 'website'];

export function ProjectMedia({ project }: { project: ProjectDefinition }) {
  const { locale } = useLanguage();
  const c = projectCopy[locale];
  const [view, setView] = useState<View>('images');
  const [imageIndex, setImageIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const image = project.images[imageIndex] ?? project.images[0];
  const fullSize = projectMediaUrl(image.src);
  const video = project.video;
  const videoUrl = projectMediaUrl(video?.src);
  const captions = projectMediaUrl(video?.captions?.src);
  const website = publicProjectUrl(project.websiteUrl);

  return (
    <section className={styles.media} aria-label={c.media}>
      <div className={styles.mediaToolbar}>
        <div className={styles.segmented} role="group" aria-label={c.media}>
          {views.map((next) => (
            <button
              key={next}
              type="button"
              aria-pressed={view === next}
              disabled={next === 'video' ? !videoUrl : next === 'website' ? !website : false}
              onClick={() => setView(next)}
            >
              {c[next]}
            </button>
          ))}
        </div>
        {view === 'images' && fullSize && (
          <a href={fullSize} target="_blank" rel="noreferrer">
            {c.fullSize} ↗
          </a>
        )}
      </div>
      {view === 'video' && videoUrl ? (
        videoFailed ? (
          <p role="status" className={styles.mediaEmpty}>
            {c.videoError}
          </p>
        ) : (
          <video
            className={styles.preview}
            controls
            playsInline
            preload="metadata"
            src={videoUrl}
            poster={projectMediaUrl(video?.poster) ?? project.images[0].src}
            onError={() => setVideoFailed(true)}
            aria-label={project.title}
          >
            {video?.captions && captions && (
              <track
                kind="captions"
                src={captions}
                srcLang={video.captions.lang}
                label={video.captions.label}
                default
              />
            )}
          </video>
        )
      ) : view === 'website' && website ? (
        <div className={styles.mediaEmpty}>
          <img src={project.images[0].src} alt="" width={1672} height={941} />
          <a href={website} target="_blank" rel="noreferrer">
            {c.visit} ↗
          </a>
        </div>
      ) : (
        <figure className={styles.figure}>
          <img
            className={styles.preview}
            src={image.src}
            alt={image.alt[locale]}
            width={1672}
            height={941}
          />
          <figcaption>{image.caption[locale]}</figcaption>
        </figure>
      )}
      {view === 'images' && project.images.length > 1 && (
        <div className={styles.imageOptions} role="group" aria-label={c.images}>
          {project.images.map((item, i) => (
            <button
              key={item.src}
              type="button"
              aria-pressed={i === imageIndex}
              aria-label={`${locale === 'en' ? 'Show' : '查看'} ${locale === 'en' ? item.label.en.toLowerCase() : item.label.zh}`}
              onClick={() => setImageIndex(i)}
            >
              {item.label[locale]}
            </button>
          ))}
        </div>
      )}
      {(!videoUrl || !website) && (
        <div className={styles.mediaNotes}>
          {!videoUrl && <span>{c.videoPending}</span>}
          {!website && <span>{c.websitePending}</span>}
        </div>
      )}
    </section>
  );
}
