import { useLanguage } from '../../i18n/language';
// 原生 modal 负责焦点封闭和背景 inert；内容和路由保持在 HTML 层。
import { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '../../components/ui/Button';
import { ButtonLink } from '../../components/ui/ButtonLink';
import { panels, type PanelId } from './hotspots';
import styles from './RoomPanel.module.scss';
import { resources } from '../../data/resources';
import { Link } from 'react-router-dom';

export function RoomPanel({ id, onDismiss }: { id: PanelId; onDismiss: () => void }) {
  const { t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const content = panels[id];
  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    heading.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement && trigger.isConnected)
        trigger.focus({ preventScroll: true });
    };
  }, []);
  return createPortal(
    <dialog
      ref={dialog}
      className={styles.panel}
      aria-labelledby="room-panel-title"
      aria-describedby="room-panel-description"
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
    >
      <div className={styles.top}>
        <span>{content.eyebrow}</span>
        <button
          type="button"
          className={styles.close}
          onClick={onDismiss}
          aria-label={t('关闭面板，回到房间')}
        >
          ×
        </button>
      </div>
      <h2 id="room-panel-title" ref={heading} tabIndex={-1}>
        {t(content.title)}
      </h2>
      <p id="room-panel-description" className={styles.description}>
        {t(content.description)}
      </p>
      <div className={styles.content}>
        <h3>{t(content.status)}</h3>
        <p>{t(content.detail)}</p>
        {id === 'library' && (
          <ul aria-label={t('资源分类')}>
            {['Components', 'Sections', 'Snippets', 'Docs'].map((category) => (
              <li key={category}>
                <Link to={`/library/${category.toLowerCase()}`}>{category}</Link>
                <span>
                  {resources.filter((resource) => resource.category === category.toLowerCase())
                    .length || t('待添加')}
                </span>
              </li>
            ))}
          </ul>
        )}
        {id === 'environment' && (
          <Button variant="outline" disabled>
            {t('时间与天气控制尚未开放')}{' '}
          </Button>
        )}
      </div>
      <div className={styles.actions}>
        {'path' in content && content.path && (
          <ButtonLink to={content.path}>{t(content.linkLabel ?? '')}</ButtonLink>
        )}
        <Button variant="outline" onClick={onDismiss}>
          {t('回到房间')}{' '}
        </Button>
      </div>
    </dialog>,
    document.body,
  );
}
