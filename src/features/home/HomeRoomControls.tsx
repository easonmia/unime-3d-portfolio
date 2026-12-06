import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { LanguageToggle } from '../../components/navigation/LanguageToggle';
import { RoomMark } from '../../components/navigation/RoomMark';
import { siteBrand } from '../../data/siteBrand';
import { quotePath } from '../../data/pages';
import { useLanguage } from '../../i18n/language';
import type { CameraPresetId } from '../../scene/camera/cameraPresets';
import type { HotspotId } from '../../scene/interaction/hotspots';
import styles from './HomeRoomControls.module.scss';

const viewpoints = [
  { id: 'overview', label: '全景', camera: 'overview' },
  { id: 'library', label: '书柜', hotspot: 'bookshelf', path: '/library' },
  { id: 'projects', label: '作品', hotspot: 'project-wall', path: '/projects' },
  { id: 'gym', label: '运动区', hotspot: 'gym-rack', camera: 'gym' },
  { id: 'window', label: '窗边', hotspot: 'window-environment' },
  { id: 'cv', label: '个人简历', hotspot: 'tablet-resume', path: '/resume' },
  { id: 'quote', label: '报价', hotspot: 'screen-pricing', path: quotePath },
] as const;

const menuLinks = [
  { label: '作品', to: '/projects' },
  { label: '书柜', to: '/library' },
  { label: '聘用我', to: '/resume' },
  { label: '获取报价', to: quotePath },
  { label: '联系我', to: '/contact' },
] as const;

const iconPaths = {
  library: 'M12 5v15m0-15C9 3 5 3 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Z',
  projects: 'M3 3h7v7H3zm11 0h7v4h-7zm0 8h7v10h-7zM3 14h7v7H3z',
  gym: 'M2 10v4m4-7v10m12-10v10m4-7v4M6 12h12',
  window: 'M3 3h18v18H3zm9 0v18M3 12h18',
  cv: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21v-1a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v1Z',
  quote: 'M6 3h8l4 4v14H6zm8 0v5h4M9 12h6m-6 4h6',
  contact: 'M2 5h20v14H2zm0 1 10 7 10-7',
  menu: 'M4 6h16M4 12h16M4 18h16',
  close: 'm6 6 12 12M18 6 6 18',
  collapse: 'm15 5-7 7 7 7',
  expand: 'm9 5 7 7-7 7',
} as const;

function Icon({ name }: { name: keyof typeof iconPaths }) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={iconPaths[name]}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface HomeRoomControlsProps {
  spatial: boolean;
  camera: CameraPresetId;
  inspected: HotspotId | null;
  onMove: (id: CameraPresetId) => void;
  onInspect: (id: HotspotId) => void;
  onPlainMode: () => void;
}

export function HomeRoomControls({
  spatial,
  camera,
  inspected,
  onMove,
  onInspect,
  onPlainMode,
}: HomeRoomControlsProps) {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  function closeMenu(restoreFocus = false) {
    setMenuOpen(false);
    if (restoreFocus) menuButton.current?.focus();
  }

  return (
    <>
      <header
        className={styles.header}
        onKeyDown={(event) => {
          if (menuOpen && event.key === 'Escape') {
            event.stopPropagation();
            closeMenu(true);
          }
        }}
      >
        <div className={styles.topBar}>
          <div className={styles.brand}>
            <RoomMark className={styles.mark} />
            <div>
              <h1>{siteBrand.name}</h1>
              <p>{siteBrand.subtitle}</p>
            </div>
          </div>
          <div className={styles.actions}>
            <LanguageToggle />
            <button
              ref={menuButton}
              className={styles.menuToggle}
              type="button"
              aria-label={t(menuOpen ? '关闭导航' : '打开导航')}
              aria-expanded={menuOpen}
              aria-controls="home-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} />
            </button>
          </div>
        </div>

        <nav
          className={styles.menu}
          id="home-navigation"
          aria-label={t('主导航')}
          hidden={!menuOpen}
        >
          {menuLinks.map(({ label, to }) => (
            <Link key={to} to={to} onClick={() => closeMenu()}>
              {t(label)}
            </Link>
          ))}
          {spatial && (
            <button
              type="button"
              onClick={() => {
                onPlainMode();
                closeMenu(true);
              }}
            >
              {t('普通浏览')}
            </button>
          )}
        </nav>

        <div className={styles.toolDock}>
          <button
            className={styles.toolToggle}
            type="button"
            aria-label={t(expanded ? '收起房间工具栏' : '展开房间工具栏')}
            aria-controls="room-viewpoints"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            <Icon name={expanded ? 'collapse' : 'expand'} />
          </button>
          <div className={styles.toolClip}>
            <div
              id="room-viewpoints"
              className={styles.toolRail}
              data-expanded={expanded}
              role="group"
              aria-label={t('房间入口')}
              inert={!expanded}
            >
              {viewpoints.map((view) => {
                const content = (
                  <>
                    {view.id !== 'overview' && <Icon name={view.id} />}
                    {t(view.label)}
                  </>
                );
                if (!spatial && 'path' in view) {
                  return (
                    <Link key={view.id} to={view.path}>
                      {content}
                    </Link>
                  );
                }
                if (!spatial && view.id === 'overview') return null;
                const pressed =
                  'camera' in view && spatial
                    ? !inspected && camera === view.camera
                    : 'hotspot' in view && inspected === view.hotspot;
                return (
                  <button
                    key={view.id}
                    type="button"
                    aria-pressed={spatial ? pressed : undefined}
                    onClick={() => {
                      if ('camera' in view && spatial) onMove(view.camera);
                      else if ('hotspot' in view) onInspect(view.hotspot);
                    }}
                  >
                    {content}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>
      {!inspected && (
        <nav className={styles.quickLinks} aria-label={t('快捷入口')}>
          <Link to="/projects">
            <Icon name="projects" /> {t('作品')}
          </Link>
          <Link to="/contact">
            <Icon name="contact" /> {t('联系我')}
          </Link>
        </nav>
      )}
    </>
  );
}
