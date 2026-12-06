import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { getProject, projectPath } from '../../data/projects';
import { useLanguage } from '../../i18n/language';
import { exhibitPose, galleryFrames, type GalleryFrameId } from '../../scene/config/galleryFrames';
import { projectCopy } from './copy';
import styles from './GalleryWallLinks.module.scss';

export function GalleryWallLinks({
  hover,
  onHover,
}: {
  hover: GalleryFrameId | null;
  onHover: (id: GalleryFrameId | null) => void;
}) {
  const { locale } = useLanguage();
  const c = projectCopy[locale];
  const pointer = useRef<GalleryFrameId | null>(null);
  const keyboard = useRef<GalleryFrameId | null>(null);

  return galleryFrames.map(({ id }) => {
    const project = getProject(id);
    const title = project?.title ?? c.other;
    const caption = (
      <span
        className={styles.caption}
        style={{ transform: `scale(${exhibitPose(id, hover).scale})` }}
      >
        {title}
      </span>
    );
    return (
      <Link
        key={id}
        to={project ? projectPath(project) : '/projects?collection=more'}
        className={styles.exhibit}
        data-exhibit={id}
        data-placeholder={id === 'other'}
        aria-label={project ? `${c.explore} ${title}` : title}
        onPointerEnter={(event) => {
          if (!project || event.pointerType === 'touch') return;
          pointer.current = id;
          onHover(id);
        }}
        onPointerLeave={() => {
          if (pointer.current !== id) return;
          pointer.current = null;
          onHover(keyboard.current);
        }}
        onClick={() => onHover(null)}
        onFocus={(event) => {
          if (!project || !event.currentTarget.matches(':focus-visible')) return;
          keyboard.current = id;
          onHover(id);
        }}
        onBlur={() => {
          if (keyboard.current !== id) return;
          keyboard.current = null;
          onHover(pointer.current);
        }}
      >
        {caption}
      </Link>
    );
  });
}
