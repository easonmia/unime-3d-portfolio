import { getProject } from '../../data/projects';
import { gallerySurface, placements, type Point3 } from './sceneConfig';

const frames = [
  { id: 'unime-nail', width: 0.69, height: 0.55 },
  { id: 'my-digital-room', width: 0.69, height: 0.55 },
  { id: 'loadplan-studio', width: 0.69, height: 0.55 },
  { id: 'other', width: 0.42, height: 0.47 },
] as const;

export type GalleryFrameId = (typeof frames)[number]['id'];

const gap = 0.165;
const featuredWidth = 0.86;
const restingWidth = 0.69;
const featuredLift = 0.018;
const rowWidth = frames.reduce((width, frame) => width + frame.width, gap * (frames.length - 1));
const [wallX, wallY, wallZ] = placements['project-wall'];

export const galleryFrames = frames.map((frame, index) => {
  const preceding = frames.slice(0, index).reduce((width, item) => width + item.width + gap, 0);
  const base: Point3 = [
    wallX - rowWidth / 2 + preceding + frame.width / 2,
    wallY - 0.34,
    wallZ + gallerySurface.depth,
  ];
  const project = Boolean(getProject(frame.id));
  // Keep the projected hit areas fixed and disjoint as the visible frames change size.
  const hitWidth = project ? Math.min(featuredWidth, frame.width + gap * 0.9) : frame.width;
  const hitHeight = project ? (frame.height * featuredWidth) / frame.width : frame.height;
  return { ...frame, base, hitWidth, hitHeight, project };
});

export function exhibitPose(id: GalleryFrameId, hovered: GalleryFrameId | null) {
  const frame = galleryFrames.find((item) => item.id === id);
  if (!frame?.project) return { scale: 1, lift: 0 };

  const featured = id === hovered;
  return {
    scale: (featured ? featuredWidth : restingWidth) / frame.width,
    lift: featured ? featuredLift : 0,
  };
}

export function isGalleryFrameId(value: string | undefined): value is GalleryFrameId {
  return frames.some((frame) => frame.id === value);
}
