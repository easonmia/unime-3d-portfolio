import { sourceFile } from './evidence';
import type { LibraryResource } from './types';

export const arcCarousel: LibraryResource = {
  featured: false,
  tags: ['Pointer events', 'Video', 'Reduced motion'],
  sourceFiles: ['sections/section-arc-drag-media-carousel.liquid'],
  sourceUrl: sourceFile('sections/section-arc-drag-media-carousel.liquid'),
  slug: 'arc-drag-media-carousel',
  title: 'Arc Drag Media Carousel',
  category: 'sections',
  project: 'unime-nail',
  summary: {
    en: 'A drag-based media carousel with an arcing composition.',
    zh: '采用弧线构图的可拖拽媒体轮播。',
  },
  description: {
    en: 'A source-reviewed development record for exploring several images or videos through a draggable, layered carousel.',
    zh: '通过可拖拽、分层的轮播来浏览多张图片或视频的源码开发记录。',
  },
  readme: [
    {
      heading: { en: 'What it solves', zh: '解决的需求' },
      body: {
        en: 'A collection of media needs more depth and browsing rhythm than a static row, while keeping the active item visually clear.',
        zh: '多项媒体内容需要比静态横排更有层次和浏览节奏，同时保持当前内容清晰突出。',
      },
    },
    {
      heading: { en: 'Recorded behavior', zh: '代码中已有的行为' },
      points: [
        {
          en: 'Pointer dragging, previous/next controls and configurable autoplay.',
          zh: '指针拖拽、前后切换与可配置自动播放。',
        },
        {
          en: 'Arc placement, scale and opacity follow the distance from the active item.',
          zh: '根据与当前项的距离调整弧线位置、缩放和透明度。',
        },
        {
          en: 'Image and video media support, with a mobile-specific layout.',
          zh: '支持图片和视频，并根据手机宽度调整布局。',
        },
      ],
    },
  ],
  notes: [
    {
      heading: { en: 'Design decisions', zh: '设计取舍' },
      body: {
        en: 'The active item leads the composition. Drag position determines depth and spacing; inactive videos pause. Autoplay is disabled when reduced motion is preferred.',
        zh: '当前项引导画面，拖拽位置决定层次与间距；非当前视频暂停，减少动态效果偏好下禁用自动播放。',
      },
    },
    {
      heading: { en: 'Still to document', zh: '待补充记录' },
      body: {
        en: 'The original library entry is a documentation placeholder. Behaviors above were checked in the existing section source; a real preview, interaction recording and full keyboard/touch review are still required.',
        zh: '原始知识库条目仍为文档占位。以上行为来自现有区块源码核对；真实预览、交互录屏和完整键盘、触摸检查仍待补充。',
      },
    },
  ],
  images: null,
};
