// 相机位置/目标集中维护；窄屏按视锥拉远，避免裁掉左侧运动区。
import { gallerySurface, placements, roomCameraFov, type Point3 } from '../config/sceneConfig';
export const cameraPresets = {
  overview: '全景',
  office: '工作室',
  gym: '运动区',
  window: '窗边',
} as const;
export type OverviewPresetId = keyof typeof cameraPresets;
export type CameraPresetId =
  OverviewPresetId | 'bookshelf' | 'book-detail' | 'gallery' | 'screens' | 'cat' | 'reading';
export interface CameraPose {
  position: Point3;
  target: Point3;
}
const poses: Record<CameraPresetId, CameraPose> = {
  overview: { position: [-6.61, 5.4, 11.14], target: [-1, 1.05, -0.25] },
  bookshelf: { position: [-3.05, 1.7, 1.55], target: [-3.05, 1.55, -1.85] },
  'book-detail': { position: [-3.05, 1.62, 0.15], target: [-3.05, 1.48, -1.55] },
  reading: { position: [0, 2.5, 4.8], target: [0, 1.7, -1] },
  gallery: { position: [0, 2.3, 4.15], target: [0, 2.25, -2.15] },
  screens: { position: [0, 2.15, 2.5], target: [0, 1.45, -0.95] },
  cat: { position: [2, 1.65, 4.5], target: [1.95, 0.3, 1.3] },
  office: { position: [-2.8, 3.5, 5.3], target: [-0.1, 1.3, -0.9] },
  gym: { position: [-7.8, 3.6, 4.9], target: [-5.1, 1.1, -0.3] },
  window: { position: [0.8, 3.9, 4.2], target: [3.4, 1.4, -0.8] },
};
export function cameraPose(id: CameraPresetId, aspect: number): CameraPose {
  const screenAspect = Number.isFinite(aspect) && aspect > 0 ? aspect : 1.6;
  const safeAspect = Math.max(screenAspect, id === 'overview' ? 0.28 : 0.45);
  if (id === 'gallery') {
    const [x, y, z] = placements['project-wall'];
    const faceZ = z + gallerySurface.depth;
    const distance = Math.max(
      3.5,
      5.08 / (2 * Math.tan((roomCameraFov * Math.PI) / 360) * safeAspect),
    );
    const bottom = y - gallerySurface.height / 2;
    // Clear the existing 1.98 m central monitor along the ray to the aperture's lower edge.
    const monitorZ = placements.desk[2] - 0.22;
    const eye = bottom + ((2.07 - bottom) * distance) / (monitorZ - faceZ);
    return { position: [x, eye, faceZ + distance], target: [x, y - 0.2, faceZ] };
  }
  // The portrait overview needs extra horizontal clearance around the two floor edges.
  const portraitMargin = Math.min(1, Math.max(0, (0.85 - safeAspect) / 0.3));
  const fitAspect = id === 'overview' ? 1.45 + 0.12 * portraitMargin : 1.05;
  const scale = Math.max(1, fitAspect / safeAspect);
  const pose = poses[id];
  const [tx, ty, tz] = pose.target;
  const [px, py, pz] = pose.position;
  return {
    target: [...pose.target],
    position: [tx + (px - tx) * scale, ty + (py - ty) * scale, tz + (pz - tz) * scale],
  };
}
