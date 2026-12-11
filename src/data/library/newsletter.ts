import { previewAsset, sourceDirectory } from './evidence';
import type { LibraryResource } from './types';

export const newsletter: LibraryResource = {
  featured: true,
  tags: ['Liquid', 'Dialog lifecycle', 'Customer form'],
  sourceFiles: [
    'source/unime-promo-popup.liquid',
    'source/unime-promo-popup.css',
    'source/unime-promo-popup.js',
  ],
  sourceUrl: sourceDirectory('shopify-section-library/sections/promo-newsletter-popup'),
  slug: 'newsletter-popup',
  title: 'Newsletter Popup',
  category: 'sections',
  project: 'unime-nail',
  summary: {
    en: 'Configurable newsletter popup with a floating teaser and campaign-aware display controls.',
    zh: '带浮动 teaser 与活动展示控制的可配置订阅弹窗。',
  },
  description: {
    en: 'A homepage newsletter invitation that becomes a floating teaser after dismissal, keeping the campaign available without immediately reopening the popup.',
    zh: '首页订阅邀请在关闭后转为浮动 teaser，让优惠活动保持可见，避免立即再次弹出。',
  },
  readme: [
    {
      heading: { en: 'What it solves', zh: '解决的需求' },
      body: {
        en: 'Visitors may want to browse before subscribing. The offer needs a clear first impression and an easy way to return after closing it.',
        zh: '访客可能希望先浏览再订阅，因此优惠既要清晰展示，也要在关闭后保留方便返回的入口。',
      },
    },
    {
      heading: { en: 'What it does', zh: '具备的效果' },
      points: [
        {
          en: 'A configurable homepage popup followed by a floating teaser.',
          zh: '可配置首页弹窗与关闭后的浮动 teaser。',
        },
        {
          en: 'Editable imagery, copy, delay, frequency and teaser placement.',
          zh: '图片、文案、延迟、展示频率和 teaser 位置可调整。',
        },
        {
          en: 'Uses Shopify’s native customer form and real form responses.',
          zh: '使用 Shopify 原生客户表单及真实提交结果。',
        },
      ],
    },
    {
      heading: { en: 'State lifecycle', zh: '状态变化' },
      body: {
        en: 'Popup → dismiss → floating teaser → reopen. Campaign-specific storage keys separate promotions; configured delay and session/local storage control frequency. Native dialog behavior supports Escape and focus; AbortController cleans up repeated section initialization.',
        zh: '弹窗 → 关闭 → 浮动 teaser → 重新打开。按活动生成存储键，结合延迟和 session/local storage 控制频率；原生 dialog 处理 Escape 与焦点，AbortController 清理重复初始化的事件。',
      },
    },
    {
      heading: { en: 'Merchant settings and reuse', zh: '配置与复用' },
      body: {
        en: 'Section-level settings expose imagery, copy, campaign key, delay, dismissal frequency, teaser position and colors. Shopify customer form responses determine success/errors; this portfolio shows static images, not a working signup form.',
        zh: 'Section 级设置提供图片、文案、活动标识、延迟、关闭频率、teaser 位置和颜色。成功/错误由 Shopify customer form 返回决定；本作品集展示静态图片，不执行真实订阅。',
      },
    },
  ],
  notes: [
    {
      heading: { en: 'Design decisions', zh: '设计取舍' },
      body: {
        en: 'Popup, dismissed teaser and completed states are kept distinct. The campaign key separates future promotions. Native dialog behavior supports Escape and focus handling.',
        zh: '区分弹窗、关闭后 teaser 和完成订阅等状态，并用活动标识隔离不同宣传；原生 dialog 处理 Escape 和焦点。',
      },
    },
    {
      heading: { en: 'Important boundaries', zh: '实现边界' },
      body: {
        en: 'Shopify manages the customer form. Discount validity and welcome emails depend on Shopify’s configured services; the theme does not create discount codes or send email itself. Real theme integration and interaction recordings still need final review.',
        zh: 'Shopify 管理客户表单；折扣有效性与欢迎邮件取决于后台服务配置，主题本身不生成折扣码或发送邮件。实际主题联调及交互录屏仍待补充。',
      },
    },
  ],
  media: [
    previewAsset('newsletter-desktop', { en: 'Desktop popup', zh: '桌面弹窗' }),
    previewAsset('newsletter-mobile', { en: 'Mobile popup', zh: '手机弹窗' }),
    previewAsset(
      'newsletter-teaser',
      { en: 'Floating teaser', zh: '关闭后的浮动 teaser' },
      {
        en: 'Static local preview of the invitation after dismissal. Clicking this picture does not submit a form or reopen a popup.',
        zh: '关闭后邀请入口的静态本地预览，图片不会提交表单或重新打开弹窗。',
      },
    ),
  ],
  images: {
    desktop: '/media/library/newsletter-desktop.png',
    mobile: '/media/library/newsletter-mobile.png',
    alt: {
      en: 'Unime Nail newsletter popup local preview',
      zh: 'Unime Nail 订阅优惠弹窗本地预览',
    },
    label: { en: 'Local preview', zh: '本地预览' },
    note: {
      en: 'Local implementation preview, not evidence of a live Shopify deployment.',
      zh: '本地实现预览，不代表 Shopify 线上部署状态。',
    },
  },
};
