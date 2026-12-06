import type { LibraryResource } from './types';

export const cartDrawer: LibraryResource = {
  slug: 'cart-drawer',
  title: 'Cart Drawer',
  category: 'components',
  project: 'unime-nail',
  summary: {
    en: 'A reusable shopping flow with product-option selection.',
    zh: '包含商品规格选择的可复用购物抽屉流程。',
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
