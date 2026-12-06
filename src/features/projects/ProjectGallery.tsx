import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { projectPath, projects, type ProjectDefinition } from '../../data/projects';
import { useLanguage, type Locale } from '../../i18n/language';
import { projectCopy } from './copy';
import styles from './Projects.module.scss';
import { galleryFrames, type GalleryFrameId } from '../../scene/config/galleryFrames';
import { GalleryWallLinks } from './GalleryWallLinks';

type Filter = 'all' | 'completed' | 'in-progress';

export function ProjectStatus({ project, locale }: { project: ProjectDefinition; locale: Locale }) {
  const c = projectCopy[locale];
  return (
    <span className={styles.status} data-progress={project.progress}>
      <span aria-hidden="true" />
      {project.progress === 'completed'
        ? c.completed
        : project.progress === 'in-progress'
          ? c.progress
          : c.unknown}
    </span>
  );
}

export function ProjectGallery({
  wall = false,
  hover = null,
  onHover = () => {},
}: {
  wall?: boolean;
  hover?: GalleryFrameId | null;
  onHover?: (id: GalleryFrameId | null) => void;
}) {
  const { locale } = useLanguage();
  const c = projectCopy[locale];
  const [params, setParams] = useSearchParams();
  const { search } = useLocation();
  const status = params.get('status');
  const active: Filter = status === 'completed' || status === 'in-progress' ? status : 'all';
  const forSale = params.get('sale') === '1';
  const more = params.get('collection') === 'more';
  const items = projects.filter(
    (project) =>
      (!more || !galleryFrames.some((frame) => frame.id === project.id)) &&
      (active === 'all' || project.progress === active) &&
      (!forSale || project.forSale),
  );

  function update(next: Filter, sale: boolean) {
    const filter = new URLSearchParams();
    if (next !== 'all') filter.set('status', next);
    if (sale) filter.set('sale', '1');
    if (more) filter.set('collection', 'more');
    setParams(filter, { replace: true, preventScrollReset: true });
  }

  return (
    <section aria-labelledby="project-title" className={styles.gallery} data-wall={wall}>
      <header className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>{c.selectedWork}</p>
          <h1 id="project-title" tabIndex={-1}>
            {more ? c.other : c.gallery}
          </h1>
        </div>
        <Link to={more ? '/projects' : '/'} className={styles.return}>
          <span aria-hidden="true">← </span>
          {more ? c.backWall : c.backRoom}
        </Link>
      </header>
      <p className={styles.intro}>{c.intro}</p>
      {wall ? (
        <GalleryWallLinks hover={hover} onHover={onHover} />
      ) : items.length ? (
        <div className={styles.grid}>
          {items.map((project) => (
            <Link
              to={{ pathname: projectPath(project), search }}
              className={styles.card}
              key={project.id}
              aria-label={`${c.explore} ${project.title}`}
            >
              <img src={project.images[0].src} alt="" width={1672} height={941} decoding="async" />
              <div className={styles.cardCopy}>
                <p className={styles.eyebrow}>{project.category[locale]}</p>
                <h2>{project.title}</h2>
                <p>{project.summary[locale]}</p>
                <div className={styles.badges}>
                  <ProjectStatus project={project} locale={locale} />
                  {project.forSale && <span className={styles.saleBadge}>{c.sale}</span>}
                </div>
                <span className={styles.cardAction}>
                  {c.explore} <span aria-hidden="true">↗</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : more && active === 'all' && !forSale ? (
        <p className={styles.empty}>{c.otherEmpty}</p>
      ) : (
        <div className={styles.empty}>
          <p role="status">{c.empty}</p>
          <button type="button" onClick={() => update('all', false)}>
            {c.clear}
          </button>
        </div>
      )}
      {!wall && !more && (
        <Link to="/projects?collection=more" className={styles.otherLink}>
          {c.other}
        </Link>
      )}
    </section>
  );
}
