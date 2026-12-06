// 相机输入边界和窄屏适配：不允许退化到目标点或产生 NaN。
import { Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { cameraPose } from './cameraPresets';

function distance(aspect: number) {
  const pose = cameraPose('overview', aspect);
  return new Vector3(...pose.position).distanceTo(new Vector3(...pose.target));
}
describe('camera framing', () => {
  it('pulls back on narrow screens so the full room still fits', () => {
    expect(distance(0.7)).toBeGreaterThan(distance(1.8));
  });
  it('keeps widening the overview framing below a 0.45 aspect ratio', () => {
    expect(distance(0.38)).toBeGreaterThan(distance(0.45));
  });
  it.each([0, -1, NaN, Infinity, 0.7, 1.8])(
    'provides a valid above-floor camera for aspect %s',
    (aspect) => {
      const pose = cameraPose('overview', aspect);
      expect(pose.position.every(Number.isFinite)).toBe(true);
      expect(pose.position[1]).toBeGreaterThan(1);
      expect(distance(aspect)).toBeGreaterThan(4);
    },
  );
});
