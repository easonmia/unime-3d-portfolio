// 物件、面板和内部路由的固定白名单。内容数据不能携带函数或任意 URL。
import type { CameraPresetId } from '../camera/cameraPresets';
import { libraryBooks } from '../config/libraryBooks';
import { getPage, quotePath } from '../../data/pages';

export type RoomPath = '/projects' | '/library' | '/resume' | '/about' | '/contact';
interface PanelDefinition {
  title: string;
  eyebrow: string;
  description: string;
  status: string;
  detail: string;
  path?: RoomPath | typeof quotePath;
  linkLabel?: string;
}
function pagePanel(path: RoomPath, linkLabel: string): PanelDefinition {
  const page = getPage(path);
  if (!page) throw new Error(`Missing room route: ${path}`);
  return { ...page, path, linkLabel };
}
export const panels = {
  projects: pagePanel('/projects', '浏览作品页面'),
  library: pagePanel('/library', '浏览资源库页面'),
  pricing: {
    ...pagePanel('/contact', '申请项目报价'),
    title: '申请项目报价',
    description: '整理项目类型、需求和期望时间。',
    status: '项目需求草稿',
    detail: '可以在联系页生成并复制一份项目需求草稿。',
    path: quotePath,
  },
  about: pagePanel('/about', '阅读关于页面'),
  resume: pagePanel('/resume', '前往简历页面'),
  skills: {
    title: '创作与开发',
    eyebrow: 'Behind the screen',
    description: '从一个想法，到一个可以探索的空间。',
    status: '个人技术介绍等待补充',
    detail:
      '这个网站使用 React、TypeScript 与 Three.js 构建。个人技能、经历与案例将在真实资料提供后加入。',
    path: '/about',
    linkLabel: '阅读关于页面',
  },
  environment: {
    title: '时间与天气',
    eyebrow: 'Outside the window',
    description: '同一片奥克兰天际线，不同时间的光。',
    status: '环境控制正在准备',
    detail:
      '后续可以自动跟随时间，或手动拖动时间、选择天气。天空塔和周围建筑保持原位，光照与天气平滑变化。',
  },
  uni: {
    title: '认识 Uni',
    eyebrow: 'A quiet companion',
    description: '给这个空间留一点陪伴。',
    status: 'Uni 的照片与介绍等待补充',
    detail: '目前的猫咪是可替换的三维示意模型。收到真实照片和介绍后，再细化外观与日常故事。',
    path: '/about',
    linkLabel: '阅读关于页面',
  },
  hobbies: {
    title: '运动与日常',
    eyebrow: 'Beyond the screen',
    description: '健身、篮球与排球，在工作之外换换节奏。',
    status: '生活内容等待补充',
    detail: '左侧开放运动区是这些兴趣的入口。具体经历、照片与故事将在资料提供后加入。',
    path: '/about',
    linkLabel: '阅读关于页面',
  },
} satisfies Record<string, PanelDefinition>;
export type PanelId = keyof typeof panels;
export type HotspotAction =
  { type: 'open-panel'; panel: PanelId } | { type: 'navigate'; path: RoomPath };
interface HotspotDefinition {
  label: string;
  camera: CameraPresetId;
  action: HotspotAction;
}
export const hotspots = {
  'project-wall': {
    label: '作品展示墙',
    camera: 'gallery',
    action: { type: 'open-panel', panel: 'projects' },
  },
  bookshelf: {
    label: '资源书架',
    camera: 'bookshelf',
    action: { type: 'open-panel', panel: 'library' },
  },
  'screen-pricing': {
    label: '左侧询价屏幕',
    camera: 'screens',
    action: { type: 'open-panel', panel: 'pricing' },
  },
  'screen-welcome': {
    label: '中央介绍屏幕',
    camera: 'screens',
    action: { type: 'open-panel', panel: 'about' },
  },
  'screen-developer': {
    label: '右侧开发屏幕',
    camera: 'screens',
    action: { type: 'open-panel', panel: 'skills' },
  },
  'tablet-resume': {
    label: '简历平板',
    camera: 'screens',
    action: { type: 'open-panel', panel: 'resume' },
  },
  'window-environment': {
    label: '窗边环境',
    camera: 'window',
    action: { type: 'open-panel', panel: 'environment' },
  },
  'uni-cat': { label: 'Uni 猫咪', camera: 'cat', action: { type: 'open-panel', panel: 'uni' } },
  'gym-rack': { label: '龙门架', camera: 'gym', action: { type: 'open-panel', panel: 'hobbies' } },
  basketball: { label: '篮球', camera: 'gym', action: { type: 'open-panel', panel: 'hobbies' } },
  volleyball: { label: '排球', camera: 'gym', action: { type: 'open-panel', panel: 'hobbies' } },
  'library-book-components': {
    label: 'Components 资源书',
    camera: 'book-detail',
    action: { type: 'open-panel', panel: 'library' },
  },
  'library-book-sections': {
    label: 'Sections 资源书',
    camera: 'book-detail',
    action: { type: 'open-panel', panel: 'library' },
  },
  'library-book-snippets': {
    label: 'Snippets 资源书',
    camera: 'book-detail',
    action: { type: 'open-panel', panel: 'library' },
  },
  'library-book-docs': {
    label: 'Docs 资源书',
    camera: 'book-detail',
    action: { type: 'open-panel', panel: 'library' },
  },
} satisfies Record<string, HotspotDefinition>;
export type HotspotId = keyof typeof hotspots;
export const hotspotIds = Object.keys(hotspots) as HotspotId[];
export function isHotspotId(id: unknown): id is HotspotId {
  return typeof id === 'string' && Object.hasOwn(hotspots, id);
}
export function dispatchHotspotAction(
  action: unknown,
  handlers: {
    openPanel: (id: PanelId) => void;
    navigate: (path: RoomPath) => void;
  },
): boolean {
  if (typeof action !== 'object' || action === null || !Object.hasOwn(action, 'type')) return false;
  if (
    'type' in action &&
    action.type === 'open-panel' &&
    Object.hasOwn(action, 'panel') &&
    'panel' in action &&
    typeof action.panel === 'string' &&
    Object.hasOwn(panels, action.panel)
  ) {
    handlers.openPanel(action.panel as PanelId);
    return true;
  }
  if (
    'type' in action &&
    action.type === 'navigate' &&
    Object.hasOwn(action, 'path') &&
    'path' in action &&
    typeof action.path === 'string' &&
    ['/projects', '/library', '/resume', '/about', '/contact'].includes(action.path)
  ) {
    handlers.navigate(action.path as RoomPath);
    return true;
  }
  return false;
}

export function bookForHotspot(id: HotspotId) {
  return libraryBooks.find((book) => book.hotspot === id)?.id ?? null;
}
