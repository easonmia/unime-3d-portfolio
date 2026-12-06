import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { useLanguage } from '../../i18n/language';
import { contactCopy, projectTypes } from './copy';
import styles from './ContactPage.module.scss';

interface Brief {
  type: (typeof projectTypes)[number];
  requirements: string;
  timeline: string;
}

export function QuoteDraft() {
  const { locale } = useLanguage();
  const c = contactCopy[locale];
  const [brief, setBrief] = useState<Brief | null>(null);
  const [status, setStatus] = useState<'ready' | 'copied' | 'selected' | 'requirementsRequired'>();
  const draftField = useRef<HTMLTextAreaElement>(null);
  const draft = brief
    ? [
        c.brief,
        `${c.type}\n${brief.type[locale]}`,
        `${c.requirements}\n${brief.requirements}`,
        brief.timeline && `${c.timeline}\n${brief.timeline}`,
      ]
        .filter(Boolean)
        .join('\n\n')
    : '';

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const type = projectTypes.find((option) => option.id === fields.get('type'));
    const requirements = String(fields.get('requirements') ?? '').trim();
    if (!type) return;
    if (!requirements) {
      setStatus('requirementsRequired');
      return;
    }
    setBrief({ type, requirements, timeline: String(fields.get('timeline') ?? '').trim() });
    setStatus('ready');
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus('copied');
    } catch {
      draftField.current?.focus();
      draftField.current?.select();
      setStatus('selected');
    }
  }

  return (
    <section className={styles.quote} aria-labelledby="quote">
      <Link to="/contact" className={styles.textLink}>
        <span aria-hidden="true">←</span> {c.back}
      </Link>
      <h2 id="quote" tabIndex={-1}>
        {c.request}
      </h2>
      <p className={styles.description}>{c.formIntro}</p>
      <form
        onSubmit={prepare}
        onChange={() => {
          setBrief(null);
          setStatus(undefined);
        }}
      >
        <label>
          {c.type}
          <select name="type" defaultValue="" required>
            <option value="" disabled>
              {c.choose}
            </option>
            {projectTypes.map((type) => (
              <option key={type.id} value={type.id}>
                {type[locale]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {c.requirements}
          <textarea name="requirements" rows={4} maxLength={2500} required />
        </label>
        <label>
          {c.timeline}
          <input name="timeline" maxLength={100} />
        </label>
        <Button type="submit">{c.prepare}</Button>
      </form>
      {brief && (
        <div className={styles.draft}>
          <label>
            {c.brief}
            <textarea ref={draftField} value={draft} readOnly rows={8} />
          </label>
          <Button variant="outline" onClick={copyBrief}>
            {c.copy}
          </Button>
        </div>
      )}
      <p role="status" className={styles.status}>
        {status ? c[status] : ''}
      </p>
    </section>
  );
}
