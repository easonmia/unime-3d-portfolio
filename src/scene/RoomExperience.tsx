import { useLanguage } from '../i18n/language';
// HTML 控制层与懒加载 WebGL 分离；禁用/失效时，普通页面仍完整可用。
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '../components/ui/Button';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SceneBoundary } from './SceneBoundary';
import { supportsWebGL } from './support';
import type { CameraPresetId } from './camera/cameraPresets';
import type { CameraRequest } from './camera/CameraController';
import type { HotspotId } from './interaction/hotspots';
import { useRoomInteraction } from './interaction/useRoomInteraction';
import { HotspotNavigation } from './interaction/HotspotNavigation';
import { RoomInspection } from './interaction/RoomInspection';
import { RoomPanel } from './interaction/RoomPanel';
import styles from './RoomExperience.module.scss';
import { useLocation, useMatch, useNavigate, useSearchParams } from 'react-router-dom';
import { getResource } from '../data/resources';
import { ResourceReader } from '../features/library/ResourceReader';
import { ResourceMenu } from '../features/library/ResourceMenu';
import { getMenuCategory } from '../data/library/config';
import { getProject } from '../data/projects';
import { ProjectGallery } from '../features/projects/ProjectGallery';
import { ProjectDetail } from '../features/projects/ProjectDetail';
import { projectCopy } from '../features/projects/copy';
import { useWideViewport } from '../hooks/useWideViewport';
import type { GalleryFrameId } from './config/galleryFrames';
import { HomeRoomControls } from '../features/home/HomeRoomControls';

const RoomCanvas = lazy(() => import('./RoomCanvas'));
export function RoomExperience() {
  const { t, locale } = useLanguage();
  const galleryCopy = projectCopy[locale];
  const resourceMatch = useMatch('/library/:slug');
  const resource = getResource(resourceMatch?.params.slug);
  const menuCategory = getMenuCategory(resourceMatch?.params.slug);
  const readingCategory = resource?.category ?? menuCategory;
  const reading = readingCategory !== undefined;
  const projectRoute = !!useMatch('/projects/*');
  const project = getProject(useMatch('/projects/:slug')?.params.slug);
  const { search } = useLocation();
  const [params] = useSearchParams();
  const more = params.get('collection') === 'more';
  const immersive = reading || projectRoute;
  const navigate = useNavigate();
  const [mode, setMode] = useState<'webgl' | 'plain' | 'unavailable'>(() =>
    supportsWebGL() ? 'webgl' : 'unavailable',
  );
  const [plainGallery, setPlainGallery] = useState(false);
  const wide = useWideViewport();
  const gallerySpatial = projectRoute && mode === 'webgl' && wide && !plainGallery;
  const wall =
    gallerySpatial &&
    !project &&
    !more &&
    params.get('sale') !== '1' &&
    !['completed', 'in-progress'].includes(params.get('status') ?? '');
  const showScene = mode === 'webgl' && (!projectRoute || gallerySpatial);
  const galleryPanel = useRef<HTMLDivElement>(null);
  const galleryPlaque = useRef<HTMLSpanElement>(null);
  const [generation, setGeneration] = useState(0);
  const [request, setRequest] = useState<CameraRequest>({ id: 'overview', sequence: 0 });
  const [hovered, setHovered] = useState<HotspotId | null>(null);
  const [exhibitHover, setExhibitHover] = useState<GalleryFrameId | null>(null);
  const reducedMotion = useReducedMotion();
  const fail = useCallback(() => setMode('unavailable'), []);
  const focusCamera = useCallback((id: CameraPresetId) => {
    setRequest((current) => ({ id, sequence: current.sequence + 1 }));
  }, []);
  const { panel, inspected, book, activate, dismiss, exitInspection, returnToShelf } =
    useRoomInteraction(focusCamera, mode === 'webgl');
  const viewport = useRef<HTMLDivElement>(null);
  const displayedRequest = useMemo<CameraRequest>(
    () =>
      gallerySpatial
        ? { id: 'gallery', sequence: request.sequence + 1 }
        : reading
          ? { id: 'reading', sequence: request.sequence + 1 }
          : request,
    [gallerySpatial, reading, request],
  );
  useEffect(() => {
    if (galleryPanel.current) galleryPanel.current.scrollTop = 0;
  }, [projectRoute, project?.id, search]);
  useEffect(() => {
    if (!gallerySpatial) galleryPanel.current?.removeAttribute('data-anchored');
  }, [gallerySpatial]);
  function closeGallery() {
    if (project) navigate({ pathname: '/projects', search });
    else if (more) navigate('/projects');
    else {
      exitInspection();
      navigate('/');
    }
  }
  function closeReader() {
    if (resource) navigate(`/library/${resource.category}`);
    else closeMenu();
  }
  function closeMenu() {
    if (mode === 'webgl') activate(`library-book-${readingCategory ?? 'sections'}`);
    else exitInspection();
    navigate('/');
  }
  useEffect(() => {
    if ((!inspected && !immersive) || !showScene) return;
    const element = viewport.current;
    const bounds = element?.getBoundingClientRect();
    if (bounds && (bounds.top < 0 || bounds.bottom > window.innerHeight))
      element?.scrollIntoView({
        behavior: reducedMotion ? 'instant' : 'smooth',
        block: projectRoute ? 'nearest' : reading ? 'start' : 'center',
      });
  }, [
    inspected,
    book,
    showScene,
    reducedMotion,
    immersive,
    reading,
    projectRoute,
    resourceMatch?.params.slug,
  ]);
  function inspect(id: HotspotId) {
    if (projectRoute) return;
    if (id === 'project-wall' && mode === 'webgl') {
      setHovered(null);
      setExhibitHover(null);
      exitInspection();
      navigate('/projects');
      return;
    }
    if (mode === 'webgl') {
      viewport.current?.focus({ preventScroll: true });
    }
    setHovered(null);
    activate(id);
  }
  function move(id: CameraPresetId, command?: CameraRequest['command']) {
    if (!command) exitInspection();
    setRequest((current) => ({ id, command, sequence: current.sequence + 1 }));
  }
  function retry() {
    exitInspection();
    setGeneration((n) => n + 1);
    setMode(supportsWebGL() ? 'webgl' : 'unavailable');
  }
  const fallback = (
    <div className={styles.fallback}>
      <span className={styles.fallbackMark} aria-hidden="true">
        ◇
      </span>
      <h2>{mode === 'plain' ? t('已切换为普通浏览') : t('当前设备未能启用 3D')}</h2>
      <p>{t('你仍可以通过导航浏览作品、资源库和简历。三维场景是额外的探索方式。')}</p>
      <Button variant="outline" onClick={retry}>
        {t('重试 3D')}{' '}
      </Button>
    </div>
  );

  return (
    <section
      className={styles.experience}
      aria-label={t('房间探索')}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && projectRoute) {
          event.preventDefault();
          closeGallery();
          return;
        }
        if (event.key === 'Escape' && reading) {
          event.preventDefault();
          closeReader();
          return;
        }
        if (event.key === 'Escape' && inspected && mode === 'webgl') {
          event.preventDefault();
          if (book) returnToShelf();
          else exitInspection();
          viewport.current?.focus({ preventScroll: true });
        }
      }}
    >
      <div
        id="room-viewport"
        ref={viewport}
        className={styles.viewport}
        data-home={!immersive}
        data-hovered={hovered !== null}
        data-inspecting={!immersive && mode === 'webgl' && inspected !== null}
        data-reading={reading}
        data-gallery={projectRoute}
        data-detail={!!project}
        data-scene={showScene}
        role="region"
        aria-label={t('三维房间视图')}
        aria-describedby={immersive ? undefined : 'room-instructions'}
        tabIndex={mode === 'webgl' && !projectRoute ? 0 : -1}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget || mode !== 'webgl' || projectRoute) return;
          const commands = {
            ArrowLeft: 'left',
            ArrowRight: 'right',
            ArrowUp: 'in',
            ArrowDown: 'out',
          } as const;
          if (event.key === 'Home') {
            event.preventDefault();
            move('overview');
          } else if (Object.hasOwn(commands, event.key)) {
            event.preventDefault();
            move(request.id, commands[event.key as keyof typeof commands]);
          }
        }}
      >
        <div className={styles.sceneLayer}>
          {showScene ? (
            <SceneBoundary key={generation} fallback={fallback} onError={fail}>
              <Suspense
                fallback={
                  <div className={styles.loading} role="status">
                    {t('正在布置房间…')}{' '}
                  </div>
                }
              >
                <RoomCanvas
                  galleryPanel={gallerySpatial ? galleryPanel : undefined}
                  galleryPlaque={galleryPlaque}
                  wall={wall}
                  exhibitHover={!projectRoute || wall ? exhibitHover : null}
                  onExhibitHover={setExhibitHover}
                  reading={reading}
                  readingBook={readingCategory ?? book}
                  book={readingCategory ?? book}
                  hovered={hovered}
                  request={displayedRequest}
                  reducedMotion={reducedMotion}
                  onInspect={inspect}
                  onHover={setHovered}
                  onFailure={fail}
                />
              </Suspense>
            </SceneBoundary>
          ) : (
            !immersive && fallback
          )}
          {gallerySpatial && (
            <span ref={galleryPlaque} className={styles.galleryPlaque} aria-hidden="true">
              {galleryCopy.gallery}
            </span>
          )}
        </div>
        {!immersive && (
          <HomeRoomControls
            spatial={mode === 'webgl'}
            camera={request.id}
            inspected={inspected}
            onMove={move}
            onInspect={inspect}
            onPlainMode={() => {
              setHovered(null);
              exitInspection();
              setMode('plain');
            }}
          />
        )}
        {projectRoute && (
          <>
            {mode === 'webgl' && wide && (
              <div className={styles.galleryModeRow} data-spatial={gallerySpatial}>
                <button
                  type="button"
                  className={styles.galleryPlain}
                  onClick={() => setPlainGallery(!plainGallery)}
                >
                  {gallerySpatial ? galleryCopy.plain : galleryCopy.spatial}
                </button>
              </div>
            )}
            {gallerySpatial && (
              <p className={styles.galleryLoading} role="status">
                {galleryCopy.loading}
              </p>
            )}
            <div
              ref={galleryPanel}
              className={styles.cabinet}
              data-spatial={gallerySpatial}
              data-detail={!!project}
              data-wall={wall}
              tabIndex={gallerySpatial ? 0 : undefined}
              role="region"
              aria-label={galleryCopy.gallery}
            >
              {project ? (
                <ProjectDetail key={project.id} project={project} />
              ) : (
                <ProjectGallery wall={wall} hover={exhibitHover} onHover={setExhibitHover} />
              )}
            </div>
          </>
        )}
        {resource && (
          <ResourceReader
            key={resource.slug}
            resource={resource}
            spatial={mode === 'webgl'}
            onClose={closeReader}
          />
        )}
        {menuCategory && (
          <ResourceMenu
            key={menuCategory}
            category={menuCategory}
            spatial={mode === 'webgl'}
            onClose={closeMenu}
          />
        )}
        {mode === 'webgl' && inspected && !immersive && (
          <RoomInspection
            id={inspected}
            book={book}
            onActivate={activate}
            onExit={() => {
              exitInspection();
              viewport.current?.focus({ preventScroll: true });
            }}
            onReturn={() => {
              returnToShelf();
              viewport.current?.focus({ preventScroll: true });
            }}
          />
        )}
      </div>
      {!immersive && (
        <div className={styles.bottomBar}>
          <p id="room-instructions">
            {mode === 'webgl'
              ? t('360° 拖动环绕 · 滚轮缩放 · 右键 / 双指平移 · 点击物件靠近')
              : t('普通页面始终可以通过顶部导航访问')}
          </p>
          {mode === 'webgl' && (
            <div className={styles.cameraButtons} role="group" aria-label={t('相机控制')}>
              <button
                type="button"
                aria-label={t('向左转动视角')}
                onClick={() => move(request.id, 'left')}
              >
                ↶
              </button>
              <button type="button" aria-label={t('回到全景')} onClick={() => move('overview')}>
                ⌂
              </button>
              <button
                type="button"
                aria-label={t('向右转动视角')}
                onClick={() => move(request.id, 'right')}
              >
                ↷
              </button>
            </div>
          )}
          <span className={styles.sceneNote}>{t('一个慢慢生长的小空间')}</span>
        </div>
      )}
      {!immersive && <HotspotNavigation spatial={mode === 'webgl'} onActivate={inspect} />}
      {!immersive && mode !== 'webgl' && panel && <RoomPanel id={panel} onDismiss={dismiss} />}
    </section>
  );
}
