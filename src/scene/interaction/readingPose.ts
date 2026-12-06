import { MathUtils, Vector3, type PerspectiveCamera } from 'three';

// Match the expanded volume to 92% × 90% of the viewport, independent of aspect ratio.
export function readingPose(camera: PerspectiveCamera) {
  const distance = 2.1;
  const height = 2 * distance * Math.tan(MathUtils.degToRad(camera.fov / 2));
  return {
    position: camera.getWorldDirection(new Vector3()).multiplyScalar(distance).add(camera.position),
    width: height * camera.aspect * 0.92,
    height: height * 0.9,
  };
}
