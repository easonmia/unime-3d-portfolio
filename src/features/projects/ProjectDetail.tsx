import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { publicProjectUrl, type ProjectDefinition } from '../../data/projects';
import { resources } from '../../data/resources';
import { quotePath } from '../../data/pages';
import { useLanguage } from '../../i18n/language';
import { projectCopy } from './copy';
import { ProjectMedia } from './ProjectMedia';
import { ProjectStatus } from './ProjectGallery';
import styles from './Projects.module.scss';

type Section = 'overview' | 'features' | 'notes';
const sections: readonly Section[] = ['overview', 'features', 'notes'];

export function ProjectDetail({ project }: { project: ProjectDefinition }) {
  const { locale } = useLanguage();
  const c = projectCopy[locale];
  const { search } = useLocation();
  const [section, setSection] = useState<Section>('overview');
  const related = resources.filter((resource) => resource.project === project.id);
  const repository = publicProjectUrl(project.repositoryUrl);
  const saleUrl = project.forSale ? publicProjectUrl(project.saleUrl) : null;

  return (
    <article aria-labelledby="project-title" className={styles.detail}>
      <header className={styles.heading}>
        <div>
          <h1 id="project-title" tabIndex={-1}>
            {project.title}
          </h1>
          <p className={styles.intro}>{project.summary[locale]}</p>
          <div className={styles.badges}>
            <span>{project.category[locale]}</span>
            <ProjectStatus project={project} locale={locale} />
            {project.forSale && <span className={styles.saleBadge}>{c.sale}</span>}
          </div>
        </div>
        <Link to={{ pathname: '/projects', search }} className={styles.return}>
          <span aria-hidden="true">← </span>
          {c.all}
        </Link>
      </header>
      <div className={styles.detailGrid}>
        <ProjectMedia project={project} />
        <section className={styles.description} aria-label={c.details}>
          <div className={styles.segmented} role="group" aria-label={c.details}>
            {sections.map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={section === key}
                onClick={() => setSection(key)}
              >
                {c[key]}
              </button>
            ))}
          </div>
          <div className={styles.story} key={section}>
            {section === 'overview' && (
              <>
                <h2>{c.what}</h2>
                <p>{project.overview[locale]}</p>
                <h2>{c.purpose}</h2>
                <p>{project.purpose[locale]}</p>
                <h2>{c.audience}</h2>
                <p>{project.audience[locale]}</p>
              </>
            )}
            {section === 'features' && (
              <>
                <h2>{c.whatItDoes}</h2>
                <ul>
                  {project.features.map((feature) => (
                    <li key={feature.en}>{feature[locale]}</li>
                  ))}
                </ul>
              </>
            )}
            {section === 'notes' && (
              <>
                <h2>{c.notes}</h2>
                <p>{project.notes[locale]}</p>
                {project.contribution && (
                  <>
                    <h2>{c.role}</h2>
                    <p>{project.contribution[locale]}</p>
                  </>
                )}
                {project.results && (
                  <>
                    <h2>{c.results}</h2>
                    <p>{project.results[locale]}</p>
                  </>
                )}
              </>
            )}
          </div>
        </section>
      </div>
      {related.length > 0 && (
        <nav className={styles.related} aria-label={c.related}>
          <h2>{c.related}</h2>
          <ul>
            {related.map((item) => (
              <li key={item.slug}>
                <Link to={`/library/${item.slug}`} aria-label={`${c.open} ${item.title}`}>
                  {item.title} <span aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {repository && (
        <a className={styles.return} href={repository} target="_blank" rel="noreferrer">
          {c.repository} ↗
        </a>
      )}
      {saleUrl && (
        <a className={styles.return} href={saleUrl} target="_blank" rel="noreferrer">
          {c.saleLink} ↗
        </a>
      )}
      <div className={styles.projectContact}>
        <Link to={quotePath} className={styles.return}>
          {c.discuss}
        </Link>
      </div>
    </article>
  );
}
