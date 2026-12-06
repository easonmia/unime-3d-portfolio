import { useLanguage } from '../i18n/language';
// 持久页面壳：普通导航无需依赖 WebGL；内容路由通过 Outlet 显示。
import { Outlet, useMatch } from 'react-router-dom';
import { Header } from '../components/navigation/Header';
import { siteBrand } from '../data/siteBrand';
import { RouteEffects } from './RouteEffects';
import styles from './AppShell.module.scss';

export function AppShell() {
  const { t } = useLanguage();
  const home = useMatch('/') !== null;
  return (
    <div className={styles.shell} data-home={home}>
      <a className={styles.skip} href="#main-content">
        {t('跳转到主要内容')}{' '}
      </a>
      {!home && <Header />}
      <RouteEffects />
      <main id="main-content" className={styles.main} tabIndex={-1}>
        <Outlet />
      </main>
      {!home && (
        <footer className={styles.footer}>
          <span>© 2026 {siteBrand.name}</span>
          <span className={styles.footerNote}>A little space for things that matter.</span>
          <span>{t('一间小房间，慢慢生长。')}</span>
        </footer>
      )}
    </div>
  );
}
