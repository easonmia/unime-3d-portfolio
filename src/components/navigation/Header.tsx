import { useLanguage } from '../../i18n/language';
// 导航使用原生链接；小屏开合状态局部管理，Escape 可返回菜单按钮。
import { useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { siteBrand } from '../../data/siteBrand';
import { pages } from '../../data/pages';
import { Button } from '../ui/Button';
import { ButtonLink } from '../ui/ButtonLink';
import styles from './Header.module.scss';
import { LanguageToggle } from './LanguageToggle';
import { RoomMark } from './RoomMark';

export function Header() {
  const location = useLocation();
  // 每次历史导航都重新初始化 disclosure，避免返回某条历史时恢复旧菜单。
  return <HeaderContent key={location.key} />;
}

function HeaderContent() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  function closeMenu(restoreFocus = false) {
    setOpen(false);
    if (restoreFocus) menuButton.current?.focus();
  }

  return (
    <header
      className={styles.header}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.preventDefault();
          closeMenu(true);
        }
      }}
    >
      <Link
        to="/"
        className={styles.brand}
        aria-label={`${siteBrand.name} ${t('首页')}`}
        onClick={() => closeMenu()}
      >
        <RoomMark className={styles.mark} />
        <span>
          <span className={styles.brandName}>{siteBrand.name}</span>
          <span className={styles.brandNote}>{siteBrand.subtitle}</span>
        </span>
      </Link>
      <div className={styles.headerActions}>
        <Button
          ref={menuButton}
          variant="outline"
          className={styles.menuToggle}
          aria-expanded={open}
          aria-controls="main-navigation"
          aria-label={open ? t('关闭导航') : t('打开导航')}
          onClick={() => setOpen(!open)}
        >
          {open ? t('收起 ×') : t('菜单 +')}
        </Button>
        <LanguageToggle />
      </div>
      <nav id="main-navigation" className={styles.nav} data-open={open} aria-label={t('主导航')}>
        {pages
          .filter((page) => page.path !== '/contact')
          .map((page) => (
            <NavLink
              key={page.path}
              to={page.path}
              className={styles.navLink}
              onClick={() => closeMenu()}
            >
              {t(page.label)}
            </NavLink>
          ))}
        <ButtonLink
          to="/contact"
          variant="outline"
          className={styles.contact}
          onClick={() => closeMenu()}
        >
          {t('打个招呼')} <span aria-hidden="true">↗</span>
        </ButtonLink>
      </nav>
    </header>
  );
}
