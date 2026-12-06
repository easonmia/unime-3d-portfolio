import type { LibraryCategory, Localized } from './types';

export const libraryRepositoryUrl = 'https://github.com/easonmia/Shopify-Project';
const categories: readonly LibraryCategory[] = ['sections', 'components', 'snippets', 'docs'];
export function getMenuCategory(slug: string | undefined) {
  return categories.find((category) => category === slug?.toLowerCase());
}
export const menuTitles: Record<LibraryCategory, Localized> = {
  sections: { en: 'Section Menu', zh: 'Section 目录' },
  components: { en: 'Component Menu', zh: 'Component 目录' },
  snippets: { en: 'Snippet Menu', zh: 'Snippet 目录' },
  docs: { en: 'Docs Menu', zh: '文档目录' },
};
