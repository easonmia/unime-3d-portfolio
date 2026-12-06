import { Link, useLocation } from 'react-router-dom';
import { ButtonLink } from '../../components/ui/ButtonLink';
import { quotePath } from '../../data/pages';
import { useLanguage } from '../../i18n/language';
import { contactCopy } from './copy';
import { QuoteDraft } from './QuoteDraft';
import styles from './ContactPage.module.scss';

export function ContactPage() {
  const { locale, t } = useLanguage();
  const { hash } = useLocation();
  const c = contactCopy[locale];
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>{c.page}</p>
        <h1 id="contact-title" tabIndex={-1}>
          {locale === 'en' ? (
            <>
              Let’s <span>talk</span>
            </>
          ) : (
            t('聊聊你的想法')
          )}
        </h1>
        <p className={styles.description}>{c.intro}</p>
      </header>
      <div className={styles.cards}>
        <section className={styles.card} aria-labelledby="contact-recruiting">
          <img src="/media/contact/recruiting.jpg" alt="" width={252} height={187} />
          <header className={styles.cardHeading}>
            <p className={styles.eyebrow}>{c.recruiting}</p>
            <h2 id="contact-recruiting">{c.hire}</h2>
          </header>
          <p className={styles.description}>{c.hireDescription}</p>
          <div className={styles.actions}>
            <ButtonLink to="/resume" variant="outline">
              {c.cv}
            </ButtonLink>
            <p className={styles.pending}>{c.contactPending}</p>
          </div>
        </section>
        <section className={styles.card} aria-labelledby="contact-project">
          <img src="/media/contact/project.jpg" alt="" width={252} height={181} />
          <header className={styles.cardHeading}>
            <p className={styles.eyebrow}>{c.clients}</p>
            <h2 id="contact-project">{c.start}</h2>
          </header>
          <p className={styles.description}>{c.projectDescription}</p>
          <div className={styles.actions}>
            <ButtonLink to={quotePath}>{c.request}</ButtonLink>
            <Link to="/projects" className={styles.textLink}>
              {c.projects}
            </Link>
          </div>
        </section>
      </div>
      {hash === '#quote' && <QuoteDraft />}
      <Link to="/" className={styles.textLink}>
        <span aria-hidden="true">←</span> {c.room}
      </Link>
    </div>
  );
}
