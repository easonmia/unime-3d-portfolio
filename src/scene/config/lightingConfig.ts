// 初始自然光参数；后续在同一场景内连续更新这些值，不切换房间/城市资产。
import type { Point3 } from './sceneConfig';
export const lightingConfig = {
  ambient: 0.9,
  hemisphere: 1.4,
  sun: { position: [4, 8, 5] as Point3, intensity: 2.2 },
  interior: { position: [0, 2.8, -1] as Point3, intensity: 0.65, distance: 7 },
};
