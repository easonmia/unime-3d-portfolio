import media from './media.json';
import type { Localized } from './types';

// Pinned to the local commit also verified through the authenticated GitHub API.
// Authentication may still be required by the repository owner.
const sourceRoot =
  'https://github.com/easonmia/Shopify-Project/tree/25c7c297a4c3eb7c36a764eed19f60465b941bf3/';
export function sourceDirectory(path: string) {
  return `${sourceRoot}${path}`;
}
export function sourceFile(path: string) {
  return `${sourceRoot.replace('/tree/', '/blob/')}${path}`;
}
export function previewAsset(key: keyof typeof media, title: Localized, note?: Localized) {
  return { ...media[key], title, note };
}
export const reviewedSourceNote: Localized = {
  en: 'Source snapshot verified against GitHub commit 25c7c29. Repository access may require permission. Source review is not live-store validation.',
  zh: '源码快照已与 GitHub 提交 25c7c29 核对；访问仓库可能需要权限。源码核对不等于线上店铺验证。',
};
