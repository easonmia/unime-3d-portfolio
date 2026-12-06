import { papillon } from './library/papillon';
import { newsletter } from './library/newsletter';
import { arcCarousel } from './library/arcCarousel';
import { cartDrawer } from './library/cartDrawer';
import type { LibraryResource } from './library/types';
export type { LibraryResource, Localized } from './library/types';

export const resources: readonly LibraryResource[] = [
  papillon,
  newsletter,
  arcCarousel,
  cartDrawer,
];
export function getResource(slug: string | undefined) {
  return resources.find((resource) => resource.slug === slug?.toLowerCase());
}
