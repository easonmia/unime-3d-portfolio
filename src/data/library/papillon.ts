import { previewAsset, sourceDirectory } from './evidence';
import type { LibraryResource } from './types';

export const papillon: LibraryResource = {
  featured: true,
  tags: ['Liquid', 'Responsive artwork', 'Accessible CTA'],
  sourceFiles: [
    'source/sections/unime-papillon-garden.liquid',
    'source/assets/unime-papillon-garden.css',
  ],
  sourceUrl: sourceDirectory('shopify-section-library/sections/unime-papillon-garden'),
  slug: 'papillon-garden',
  title: 'Papillon Garden',
  category: 'sections',
  project: 'unime-nail',
  summary: {
    en: 'Responsive campaign section with separate desktop and mobile artwork and an editable HTML CTA.',
    zh: '使用独立桌面、手机素材与可编辑 HTML CTA 的响应式宣传 Section。',
  },
  description: {
    en: 'A collection-launch composition that keeps the artwork intentional on both desktop and mobile, with a configurable call to action.',
    zh: '用于系列发布的视觉区块，在桌面和手机上分别保留完整构图，并提供可配置的行动按钮。',
  },
  readme: [
    {
      heading: { en: 'What it solves', zh: '解决的需求' },
      body: {
        en: 'A campaign needs a distinctive visual identity without forcing the same wide artwork into a narrow mobile crop. The collection link also needs to remain a real, readable control.',
        zh: '宣传页面需要鲜明的视觉，同时不能把同一张横图生硬裁切到手机上；系列入口也需要保持为真实、可读的按钮。',
      },
    },
    {
      heading: { en: 'What it does', zh: '具备的效果' },
      points: [
        {
          en: 'Separate desktop and mobile background and transparent text-art layers.',
          zh: '桌面、手机独立背景与透明文字图层。',
        },
        {
          en: 'Editable CTA text, destination and placement.',
          zh: '可配置按钮文字、跳转地址与位置。',
        },
        {
          en: 'Decorative hover/focus motion and optional entrance motion, with a reduced-motion alternative.',
          zh: '悬浮与键盘焦点装饰动效、可选入场动画及减少动态效果适配。',
        },
      ],
    },
    {
      heading: { en: 'Implementation and configuration', zh: '实现与配置' },
      body: {
        en: 'Liquid renders separate background and transparent text-art layers with responsive image fallbacks. Section schema exposes the four artwork slots, CTA label/link/screen-reader label, width mode and optional entrance motion. The CTA is HTML; the button drawn in the campaign artwork is not interactive.',
        zh: 'Liquid 渲染独立背景与透明文字图层，并提供跨端素材回退。Schema 配置四个图片位、CTA 文字/链接/屏幕阅读器标签、宽度模式和可选入场动效。CTA 由 HTML 实现，宣传图中绘制的按钮不可点击。',
      },
    },
    {
      heading: { en: 'Reusable structure', zh: '可复用结构' },
      body: {
        en: 'Section-scoped CSS separates campaign identity from the accessible link. Replace campaign artwork and CTA settings without changing the host template. A final authorized Shopify preview is needed to verify crops and focus behavior.',
        zh: '局部 CSS 将宣传视觉与可访问链接分开。替换素材和 CTA 配置即可复用于其他活动；实际裁切和焦点行为仍需在获授权的 Shopify 预览中验证。',
      },
    },
  ],
  notes: [
    {
      heading: { en: 'Design decisions', zh: '设计取舍' },
      body: {
        en: 'The detailed campaign typography stays in the artwork. The CTA stays in HTML so its label, destination and keyboard focus remain configurable. Styling is scoped to this section.',
        zh: '精细宣传字体保留在图片中，行动按钮使用 HTML，确保文字、链接与键盘焦点可配置；样式仅作用于本区块。',
      },
    },
    {
      heading: { en: 'What to review next', zh: '后续检查重点' },
      body: {
        en: 'Check the final image crops, one-line button text and decorative motion in the actual theme. This entry currently shows original campaign artwork, not a live storefront capture.',
        zh: '在实际主题中复查图片裁切、按钮单行显示与装饰动效。目前展示原始宣传设计图，并非线上店面截图。',
      },
    },
  ],
  media: [
    previewAsset('papillon-desktop', { en: 'Desktop artwork', zh: '桌面宣传设计图' }),
    previewAsset('papillon-mobile', { en: 'Mobile artwork', zh: '手机宣传设计图' }),
  ],
  images: {
    desktop: '/media/library/papillon-desktop.png',
    mobile: '/media/library/papillon-mobile.png',
    alt: {
      en: 'Papillon Garden campaign artwork with translucent butterflies and pale flowers',
      zh: 'Papillon Garden 宣传设计图，包含透明蝴蝶和浅色花朵',
    },
    label: { en: 'Campaign artwork', zh: '宣传设计图' },
    note: {
      en: 'Original campaign artwork. Storefront captures and an interaction recording are still to be added.',
      zh: '原始宣传设计图，店面截图与交互录屏待补充。',
    },
  },
};
