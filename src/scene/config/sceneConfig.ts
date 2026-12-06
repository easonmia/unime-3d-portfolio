// Y-up / 米制：对象 ID 与空间变换集中维护，未来换 GLB 不改页面或热点契约。
export type Point3 = [number, number, number];
export const placements = {
  'room-shell': [0, 0, 0],
  'project-wall': [0, 2.25, -2.28],
  desk: [0, 0, -0.9],
  // 左移并靠后，让开展示墙，同时避开运动架的右侧横杆。
  bookshelf: [-3.05, 0, -1.95],
  'gym-rack': [-5.1, 0, -0.15],
  'window-environment': [3.5, 0, 0],
  'uni-cat': [1.95, 0, 1.3],
  'auckland-skyline': [5.2, -1, -3.8],
} satisfies Record<string, Point3>;
export type SceneObjectId = keyof typeof placements;

// The gallery uses the inner aperture of the existing 4.15 × 1.63 m frame.
export const gallerySurface = { width: 3.98, height: 1.43, depth: 0.155 };
export const roomCameraFov = 38;

// 原型桌面从左侧加长，右端与屏幕区不移动；支撑脚跟随新左端。
export const deskLayout = { width: 4.65, centerX: -0.5, leftLegX: -2.64, rightLegX: 1.64 };

// 运动区左移后只延展地台左边缘，保持工作室与露台位置不变。
export const platformLayout = { width: 11.4, centerX: -1.1 };

// 只在真实模型准备好后填写本地路径；默认全部使用可替换几何体。
export const modelAssets: Partial<Record<SceneObjectId, string>> = {};
export const sceneQuality = { dpr: [1, 1.5] as [number, number], shadowMap: 1024 };
