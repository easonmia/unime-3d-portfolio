import { previewAsset, sourceDirectory } from './evidence';
import type { LibraryResource } from './types';

export const cartDrawer: LibraryResource = {
  featured: true,
  tags: ['Cart Ajax', 'Liquid snippets', 'Variant selection'],
  sourceFiles: [
    'source/assets/cart-drawer.js',
    'source/assets/component-cart-items.js',
    'source/assets/unime-cart-product-drawer.js',
    'source/assets/unime-cart-drawer.css',
    'source/snippets/cart-products.liquid',
    'source/snippets/cart-summary.liquid',
    'source/snippets/unime-cart-recommendations.liquid',
    'source/snippets/unime-cart-threshold.liquid',
  ],
  sourceUrl: sourceDirectory('shopify-section-library/sections/unime-cart-drawer'),
  slug: 'cart-drawer',
  title: 'Cart Drawer',
  category: 'components',
  project: 'unime-nail',
  summary: {
    en: 'Shopify cart drawer with quantity updates, shipping progress and recommendation variant selection.',
    zh: '支持数量更新、免运费进度与推荐商品规格选择的 Shopify 购物车抽屉。',
  },
  description: {
    en: 'An in-page cart that brings quantity updates, shipping progress, recommendations and product-option selection into one shopping flow.',
    zh: '把数量更新、免运费进度、推荐商品和规格选择整合在站内购物流程中。',
  },
  readme: [
    {
      heading: { en: 'What it solves', zh: '解决的需求' },
      body: {
        en: 'Customers need to review their cart and choose recommended products without losing the context of the page they are browsing.',
        zh: '顾客需要在保留当前浏览上下文的同时查看购物车，并为推荐商品选择规格。',
      },
    },
    {
      heading: { en: 'What it does', zh: '具备的效果' },
      points: [
        {
          en: 'Quantity changes, removal, empty states and cart-count updates.',
          zh: '数量调整、删除、空状态与购物车数量同步。',
        },
        {
          en: 'Configurable shipping-threshold progress and reached-state glow.',
          zh: '可配置免运费进度与达标后的发光状态。',
        },
        {
          en: 'In-stock recommendations and a second drawer for product options.',
          zh: '有货商品推荐，以及用于规格选择的第二层抽屉。',
        },
      ],
    },
    {
      heading: { en: 'State synchronization', zh: '状态同步' },
      body: {
        en: 'Liquid renders initial cart items, line prices and cart.total_price. component-cart-items.js debounces quantity changes and applies Shopify-rendered responses; cart:update coordinates the drawer and header count. Loading/error handling belongs to the cart flow, not fixture totals.',
        zh: 'Liquid 渲染初始商品、行价格与 cart.total_price；component-cart-items.js 对数量变更防抖并应用 Shopify 返回的区块，cart:update 协调抽屉与 Header 数量。加载和错误状态属于真实购物车流程，fixture 总价不代表集成验证。',
      },
    },
    {
      heading: { en: 'Recommendation handoff and reuse', zh: '推荐流程与复用' },
      body: {
        en: 'Available recommendations exclude products already in the cart. A separate product drawer resolves variant options before add-to-cart, then hands control back to the cart. Reuse requires matching snippets, assets, settings and host-theme events; this is not a single drop-in Section.',
        zh: '推荐商品过滤缺货项和购物车已有项；独立商品抽屉先完成规格选择再加购，并将控制权交回购物车。复用需要匹配 snippets、assets、配置与宿主主题事件，不是单文件 Section。',
      },
    },
  ],
  notes: [
    {
      heading: { en: 'Design decisions', zh: '设计取舍' },
      body: {
        en: 'Shopify-returned prices and cart data remain authoritative. Product selection is a distinct step rather than adding an item before its options are chosen.',
        zh: '以 Shopify 返回的价格和购物车数据为准；先完成商品规格选择，再执行加购。',
      },
    },
    {
      heading: { en: 'Reuse and review', zh: '复用与检查' },
      body: {
        en: 'This is a multi-file component, not a complete fixed page or a single drop-in section. Local previews exist; final theme keyboard, cart and drawer-handoff checks still need review.',
        zh: '这是多文件组件，既不是完整固定页面，也不是单个可直接插入的 Section。已有本地预览，最终主题中的键盘、购物车和抽屉切换仍需检查。',
      },
    },
  ],
  media: [
    previewAsset(
      'cart-main',
      { en: 'Cart overview', zh: '购物车主界面' },
      {
        en: 'Local fixture: cart items, estimated total and recommendations with placeholder product images. Quantity controls are not visible in this capture.',
        zh: '本地 fixture：商品列表、预估总价和推荐区；商品图为占位，截图未展示数量控件。',
      },
    ),
    previewAsset('cart-options-desktop', { en: 'Desktop variant selection', zh: '桌面规格选择' }),
    previewAsset('cart-options-mobile', { en: 'Mobile variant selection', zh: '手机规格选择' }),
    previewAsset(
      'cart-threshold',
      { en: 'Shipping threshold comparison', zh: '免运费达标对比' },
      {
        en: 'Top: design reference. Bottom: local browser implementation. This is a comparison image, not a live cart capture.',
        zh: '上方为设计参考，下方为本地浏览器实现；这是对比图，并非线上购物车截图。',
      },
    ),
  ],
  images: {
    desktop: '/media/library/cart-drawer-desktop.png',
    mobile: '/media/library/cart-drawer-mobile.png',
    alt: {
      en: 'Unime Nail cart and product-selection drawer local preview',
      zh: 'Unime Nail 购物车与商品选择抽屉本地预览',
    },
    label: { en: 'Local preview', zh: '本地预览' },
    note: {
      en: 'Local fixture preview. A final Shopify-theme recording is still to be added.',
      zh: '本地测试预览，实际 Shopify 主题录屏待补充。',
    },
  },
};
