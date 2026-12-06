// 分类书代表资源入口；真实资源条目尚未提供，不伪造项目或下载链接。
export const libraryBooks = [
  {
    id: 'components',
    hotspot: 'library-book-components',
    title: 'Components',
    subtitle: '可复用组件',
    description: '已收录 Cart Drawer 等可复用交互。完整页面放在项目案例中。',
    color: 'teal',
    x: -0.33,
  },
  {
    id: 'sections',
    hotspot: 'library-book-sections',
    title: 'Sections',
    subtitle: '页面区块',
    description: '打开 Section Menu，浏览三个精选区块的预览、README 与 Notes。',
    color: 'terracotta',
    x: -0.11,
  },
  {
    id: 'snippets',
    hotspot: 'library-book-snippets',
    title: 'Snippets',
    subtitle: '代码片段',
    description: '整理可以重复使用的 Liquid 与界面片段。真实代码等待添加。',
    color: 'oakLight',
    x: 0.11,
  },
  {
    id: 'docs',
    hotspot: 'library-book-docs',
    title: 'Docs',
    subtitle: '文档与笔记',
    description: '资源使用说明与开发笔记。真实文档等待添加。',
    color: 'leafDark',
    x: 0.33,
  },
] as const;
export type LibraryBookId = (typeof libraryBooks)[number]['id'];
export const bookRest = { y: 1.44, z: 0.09 };
export function libraryBook(id: LibraryBookId) {
  const found = libraryBooks.find((book) => book.id === id);
  if (!found) throw new Error('Unknown library book');
  return found;
}
