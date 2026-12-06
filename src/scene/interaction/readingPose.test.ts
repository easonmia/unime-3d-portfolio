import { PerspectiveCamera } from 'three';
import { expect, it } from 'vitest';
import { readingPose } from './readingPose';

it.each([0.45, 1, 1.8])(
  'keeps the reading volume centered with a readable border at aspect %s',
  (aspect) => {
    const camera = new PerspectiveCamera(38, aspect, 0.1, 100);
    camera.position.set(-3, 2, 5);
    camera.lookAt(0, 1, 0);
    camera.updateMatrixWorld();
    const pose = readingPose(camera);
    expect(pose.position.clone().project(camera).x).toBeCloseTo(0);
    expect(pose.position.clone().project(camera).y).toBeCloseTo(0);
    expect(pose.width / pose.height).toBeCloseTo((aspect * 0.92) / 0.9);
    expect(pose.width).toBeGreaterThan(0);
  },
);
