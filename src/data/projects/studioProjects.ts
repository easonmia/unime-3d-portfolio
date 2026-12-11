import type { ProjectDefinition } from './types';

export const digitalRoomProject: ProjectDefinition = {
  id: 'my-digital-room',
  title: 'My Digital Room',
  category: { en: 'Interactive portfolio', zh: '交互作品集' },
  progress: 'in-progress',
  forSale: false,
  summary: {
    en: 'A personal portfolio set inside an explorable 3D studio.',
    zh: '一间可以自由探索的 3D 工作室，也是一份个人作品集。',
  },
  overview: {
    en: 'Explore the studio and discover work on the gallery wall and reusable Shopify resources on the bookshelf.',
    zh: '逛逛这间工作室，在展墙上看作品，在书架上找到可复用的 Shopify 资源。',
  },
  purpose: {
    en: 'Give visitors a spatial way to discover projects, with direct links to the details.',
    zh: '让访客在空间里发现项目，也可以通过链接直达详情。',
  },
  audience: { en: 'Portfolio visitors and collaborators.', zh: '作品集访客与合作伙伴。' },
  features: [
    {
      en: 'Orbit, zoom and camera transitions to points of interest.',
      zh: '支持环绕、缩放和热点镜头过渡。',
    },
    {
      en: 'English and Chinese content, with a readable 2D view.',
      zh: '支持中英切换与普通阅读模式。',
    },
  ],
  notes: {
    en: 'The studio is evolving as more work is added.',
    zh: '展厅会随项目的增加继续更新。',
  },
  images: [
    {
      src: '/media/projects/digital-room.jpg',
      label: { en: 'Studio overview', zh: '工作室全景' },
      alt: {
        en: '3D studio with a gym, desk and balcony',
        zh: '包含运动区、书桌和阳台的 3D 工作室',
      },
      caption: { en: 'Studio overview · local build', zh: '工作室全景 · 本地版本' },
    },
  ],
};

export const loadplanProject: ProjectDefinition = {
  id: 'loadplan-studio',
  websiteUrl: 'https://uniloadplan.unimestudio.com/',
  title: 'LOADPLAN Studio',
  cover: '/media/projects/loadplan-cover.jpg',
  category: { en: '3D planning tool', zh: '3D 规划工具' },
  progress: 'in-progress',
  forSale: false,
  summary: {
    en: 'An interactive 3D prototype for planning truck loads of building materials.',
    zh: '用于规划建材装车布局的 3D 交互原型。',
  },
  overview: {
    en: 'Arrange packages on a truck deck and review the loading layout across delivery stops.',
    zh: '在车厢内摆放货件，按不同配送站点查看装载布局。',
  },
  purpose: {
    en: 'Make it easier to compare layouts and see which packages go to each delivery stop.',
    zh: '帮助对比不同装车方案，并看清每站配送对应的货件。',
  },
  audience: {
    en: 'Building-material dispatch and loading planners.',
    zh: '负责建材配送和装载规划的人员。',
  },
  features: [
    {
      en: 'An interactive load layout with orbit and top views.',
      zh: '可环绕和俯视的交互装车布局。',
    },
    {
      en: 'Package placement, order import and multi-stop planning.',
      zh: '支持货件摆放、订单导入和多站配送规划。',
    },
  ],
  notes: {
    en: 'Local prototype shown with sample cargo. Vehicle-specific checks remain to be verified.',
    zh: '图片为使用示例货件的本地原型，具体车辆的装载条件仍需核验。',
  },
  images: [
    {
      src: '/media/projects/loadplan-workspace.jpg',
      label: { en: 'Loading workspace', zh: '装车工作台' },
      alt: {
        en: 'LOADPLAN workspace with a truck deck and timber packages',
        zh: '带有车厢和木材货件的 LOADPLAN 工作台',
      },
      caption: { en: 'Loading workspace · example order', zh: '装车工作台 · 示例订单' },
    },
  ],
};
