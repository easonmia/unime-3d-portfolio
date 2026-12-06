import type { Localized } from '../library/types';

export type ProjectProgress = 'completed' | 'in-progress' | 'unconfirmed';

export interface ProjectImage {
  src: string;
  label: Localized;
  alt: Localized;
  caption: Localized;
}

export interface ProjectVideo {
  src: string;
  poster?: string;
  captions?: { src: string; lang: 'en' | 'zh'; label: string };
}

export interface ProjectDefinition {
  id: string;
  title: string;
  category: Localized;
  progress: ProjectProgress;
  forSale: boolean;
  saleUrl?: string;
  websiteUrl?: string;
  repositoryUrl?: string;
  summary: Localized;
  overview: Localized;
  purpose: Localized;
  audience: Localized;
  contribution?: Localized;
  results?: Localized;
  features: readonly Localized[];
  notes: Localized;
  cover?: string;
  images: readonly [ProjectImage, ...ProjectImage[]];
  video?: ProjectVideo;
}
