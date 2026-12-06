import { useLanguage } from '../i18n/language';
// 客户端导航后更新标题并把焦点移至正文；首次加载保留浏览器原有焦点。
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { siteBrand } from '../data/siteBrand';
import { getPage } from '../data/pages';
import { getResource } from '../data/resources';
import { getMenuCategory, menuTitles } from '../data/library/config';
import { getProject } from '../data/projects';
import { projectCopy } from '../features/projects/copy';

export function RouteEffects() {
  const { t, locale } = useLanguage();
  const { pathname, search, hash } = useLocation();
  const quote = /^\/contact\/?$/i.test(pathname) && hash === '#quote';
  const previousQuote = useRef(false);
  const more =
    /^\/projects\/?$/i.test(pathname) && new URLSearchParams(search).get('collection') === 'more';
  const previousMore = useRef(more);
  const previousPath = useRef(pathname);

  useEffect(() => {
    const resource = getResource(pathname.replace(/\/$/, '').match(/^\/library\/([^/]+)$/i)?.[1]);
    const menu = getMenuCategory(pathname.replace(/\/$/, '').match(/^\/library\/([^/]+)$/i)?.[1]);
    const normalized = pathname.toLowerCase().replace(/\/$/, '');
    const project = getProject(normalized.match(/^\/projects\/([^/]+)$/)?.[1]);
    const title =
      resource?.title ??
      (menu ? menuTitles[menu][locale] : undefined) ??
      project?.title ??
      (normalized === '/projects'
        ? more
          ? projectCopy[locale].other
          : projectCopy[locale].gallery
        : t(pathname === '/' ? '首页' : (getPage(pathname)?.title ?? '页面未找到')));
    document.title = `${title} · ${siteBrand.name}`;
    if (
      previousPath.current !== pathname ||
      previousMore.current !== more ||
      previousQuote.current !== quote
    ) {
      const returnedToRoom =
        pathname === '/' && /^\/(library\/|projects)/i.test(previousPath.current);
      (
        (quote ? document.getElementById('quote') : document.getElementById('contact-title')) ??
        document.getElementById('resource-title') ??
        document.getElementById('project-title') ??
        (returnedToRoom ? document.getElementById('room-viewport') : null) ??
        document.getElementById('main-content')
      )?.focus();
    }
    previousPath.current = pathname;
    previousMore.current = more;
    previousQuote.current = quote;
  }, [pathname, more, quote, t, locale]);

  return null;
}
