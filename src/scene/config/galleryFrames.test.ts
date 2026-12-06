import { expect, it } from 'vitest';
import { exhibitPose, galleryFrames, type GalleryFrameId } from './galleryFrames';

const projectIds = ['unime-nail', 'my-digital-room', 'loadplan-studio'] as const;

it('starts all three projects at equal size and restores them after hover', () => {
  const frames = galleryFrames.filter((frame) => frame.project);
  for (const dimension of ['width', 'height'] as const) {
    const sizes = frames.map((frame) => frame[dimension] * exhibitPose(frame.id, null).scale);
    expect(new Set(sizes).size).toBe(1);
  }
  for (const frame of frames) expect(exhibitPose(frame.id, null)).toEqual({ scale: 1, lift: 0 });
});

it.each(projectIds)('only enlarges the hovered exhibit for %s', (hover) => {
  const featured = hover;
  const index = galleryFrames.findIndex((frame) => frame.id === featured);

  for (const dimension of ['width', 'height'] as const) {
    const lengths = galleryFrames.map(
      (frame) => frame[dimension] * exhibitPose(frame.id, hover).scale,
    );
    expect(lengths[index]).toBeGreaterThan(
      Math.max(...lengths.filter((_, i) => i !== index)) * 1.15,
    );
  }
});

it.each([null, ...projectIds, 'other'] satisfies (GalleryFrameId | null)[])(
  'leaves a gap between adjacent exhibits for %s',
  (hover) => {
    const edges = galleryFrames.map((frame) => {
      const halfWidth = (frame.width * exhibitPose(frame.id, hover).scale) / 2;
      return [frame.base[0] - halfWidth, frame.base[0] + halfWidth] as const;
    });

    let previousRight = -Infinity;
    for (const [left, right] of edges) {
      expect(left - previousRight).toBeGreaterThan(0.04);
      previousRight = right;
    }
  },
);
