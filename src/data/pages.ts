// 导航、页面标题与占位信息的统一数据源；不填入虚构的个人资料。
import { matchPath } from 'react-router-dom';
export interface PageDefinition {
  path: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  status: string;
  detail: string;
  index: string;
}

export const quotePath = '/contact#quote';

export const pages: readonly PageDefinition[] = [
  {
    path: '/projects',
    label: '作品',
    eyebrow: 'Selected work',
    title: '作品档案',
    description: '让每一个想法，都有被看见的地方。',
    status: '已收录 Unime Nail 项目',
    detail: '从 Unime Nail 的 Papillon Garden 开始，了解宣传视觉与 Shopify 区块实现。',
    index: '01',
  },
  {
    path: '/library',
    label: '资源库',
    eyebrow: 'The library',
    title: 'Shopify 资源库',
    description: '把常用的积累，整理成随手可取的书架。',
    status: '已收录三个 Section 与一个 Component',
    detail: '先打开分类目录，再查看每个条目的预览、需求说明、效果与开发笔记。',
    index: '02',
  },
  {
    path: '/resume',
    label: '简历',
    eyebrow: 'A little introduction',
    title: '我的简历',
    description: '从这里，开始认识彼此。',
    status: '简历文件尚未提供',
    detail: '收到真实的经历介绍和 PDF 后，这里会提供可阅读的简历与下载入口。当前没有可下载的文件。',
    index: '03',
  },
  {
    path: '/about',
    label: '关于',
    eyebrow: 'Behind the room',
    title: '关于这个空间',
    description: '工作之外，还有热爱与日常。',
    status: '个人介绍等待补充',
    detail:
      '未来会在这里介绍创作方式、技术方向，以及健身、篮球、排球与 Uni。具体内容将依据真实资料填写。',
    index: '04',
  },
  {
    path: '/contact',
    label: '联系',
    eyebrow: 'Start a conversation',
    title: '聊聊你的想法',
    description: '好的合作，从一次简单的交流开始。',
    status: '联系方式尚未配置',
    detail:
      '这里已为后续联系方式和项目询价预留空间。当前不会收集或发送任何信息；正式入口配置后再开放。',
    index: '05',
  },
];

export function getPage(path: string) {
  // 与 Router 共用匹配规则，避免尾斜杠和大小写导致页面与标题不一致。
  return pages.find((page) => matchPath({ path: page.path, end: true }, path));
}
