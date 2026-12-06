import { Link } from 'react-router-dom';
import { getProject, projectPath, publicProjectUrl } from '../../data/projects';
import { useLanguage } from '../../i18n/language';
import { readerCopy } from './copy';
import styles from './ProjectLinks.module.scss';

export function ProjectLinks({ projectId }: { projectId: string }) {
  const { locale } = useLanguage();
  const c = readerCopy[locale];
  const project = getProject(projectId);
  if (!project) return null;
  const website = publicProjectUrl(project.websiteUrl);
  return (
    <div className={styles.links}>
      <Link to={projectPath(project)}>
        {c.project} <span aria-hidden="true">→</span>
      </Link>
      {website ? (
        <a href={website} target="_blank" rel="noreferrer">
          {c.website} ↗
        </a>
      ) : (
        <span className={styles.pending}>{c.websitePending}</span>
      )}
    </div>
  );
}
