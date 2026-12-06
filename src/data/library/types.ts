import type { Locale } from '../../i18n/language';

export type Localized = Record<Locale, string>;
export type LibraryCategory = 'sections' | 'components' | 'snippets' | 'docs';
export interface ResourceStory {
  heading: Localized;
  body?: Localized;
  points?: readonly Localized[];
}
export interface LibraryResource {
  slug: string;
  title: string;
  category: LibraryCategory;
  project: string;
  summary: Localized;
  description: Localized;
  readme: readonly ResourceStory[];
  notes: readonly ResourceStory[];
  images: {
    desktop: string;
    mobile: string;
    alt: Localized;
    label: Localized;
    note: Localized;
  } | null;
}
