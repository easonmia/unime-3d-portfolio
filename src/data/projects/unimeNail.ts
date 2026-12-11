import { libraryRepositoryUrl } from '../library/config';
import type { ProjectDefinition } from './types';

// Add the role, video and public links here when supplied.
export const unimeProject: ProjectDefinition = {
  id: 'unime-nail',
  websiteUrl: 'https://unimenails.com/',
  title: 'Unime Nail',
  category: { en: 'Shopify / E-commerce', zh: 'Shopify / 电商' },
  progress: 'in-progress',
  forSale: false,
  repositoryUrl: libraryRepositoryUrl,
  summary: {
    en: 'Shopify storefront design and reusable shopping interactions.',
    zh: 'Shopify 店面设计与可复用的购物交互。',
  },
  overview: {
    en: 'A Shopify project connecting collection launches, newsletter sign-ups and cart interactions.',
    zh: '将系列发布、邮件订阅和购物车交互整合在同一个 Shopify 项目中。',
  },
  purpose: {
    en: 'Give each collection a distinctive presentation and help customers explore products without losing their place.',
    zh: '为每个系列保留独特的视觉，并让顾客浏览商品和操作购物车时保留当前浏览位置。',
  },
  audience: {
    en: 'A nail brand presenting its collections and developing its online shopping experience.',
    zh: '用于美甲品牌展示系列并完善线上购物体验。',
  },
  features: [
    {
      en: 'Campaign artwork with separate desktop and mobile compositions.',
      zh: '分别适配桌面和手机构图的系列宣传区块。',
    },
    {
      en: 'Newsletter popup with a lighter invitation after dismissal.',
      zh: '关闭订阅弹窗后保留轻量订阅入口。',
    },
    { en: 'A draggable carousel for images and videos.', zh: '用于浏览图片和视频的可拖拽轮播。' },
    {
      en: 'Cart and product drawers for quantity changes and option selection.',
      zh: '可调整数量、选择商品规格的购物车与商品抽屉。',
    },
  ],
  notes: {
    en: 'The campaign images are original artwork. The newsletter and cart images are local previews; a storefront recording and final theme review are still pending.',
    zh: '宣传图片为原始设计图；订阅和购物车图片为本地预览。实际店面录屏与主题联调仍待补充。',
  },
  images: [
    {
      src: '/media/library/papillon-desktop.png',
      label: { en: 'Campaign artwork', zh: '宣传设计图' },
      alt: { en: 'Papillon Garden desktop campaign artwork', zh: 'Papillon Garden 桌面宣传设计图' },
      caption: {
        en: 'Papillon Garden · Original campaign artwork',
        zh: 'Papillon Garden · 原始宣传设计图',
      },
    },
    {
      src: '/media/library/papillon-mobile.png',
      label: { en: 'Mobile artwork', zh: '手机构图' },
      alt: { en: 'Papillon Garden mobile campaign artwork', zh: 'Papillon Garden 手机宣传设计图' },
      caption: { en: 'Papillon Garden · Mobile composition', zh: 'Papillon Garden · 手机构图' },
    },
    {
      src: '/media/library/newsletter-desktop.png',
      label: { en: 'Newsletter popup', zh: '订阅弹窗' },
      alt: { en: 'Newsletter Popup desktop preview', zh: '订阅弹窗桌面预览' },
      caption: { en: 'Newsletter Popup · Local preview', zh: '订阅弹窗 · 本地预览' },
    },
    {
      src: '/media/library/cart-drawer-desktop.png',
      label: { en: 'Cart drawer', zh: '购物车抽屉' },
      alt: { en: 'Cart Drawer desktop preview', zh: '购物车抽屉桌面预览' },
      caption: { en: 'Cart Drawer · Local fixture preview', zh: '购物车抽屉 · 本地测试预览' },
    },
  ],
};
