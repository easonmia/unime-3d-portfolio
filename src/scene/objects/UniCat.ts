// 未收到 Uni 实拍，使用清楚可替换的灰猫几何示意，不宣称真实毛色复刻。
import type { ModelKit } from '../model/kit';

export function createCat(k: ModelKit) {
  const g = k.group('uni-cat');
  k.cylinder(g, 'cat-bed-base', 0.48, 0.45, 0.12, [0, 0.12, 0], 'rug');
  k.ring(g, 'cat-bed-rim', 0.43, 0.085, [0, 0.2, 0], 'cream', [Math.PI / 2, 0, 0]);
  k.sphere(g, 'cat-body', [0.3, 0.18, 0.27], [0.02, 0.32, -0.015], 'cat');
  k.sphere(g, 'cat-head', [0.16, 0.15, 0.14], [0.17, 0.45, 0.16], 'cat');
  for (const x of [0.055, 0.285]) k.cylinder(g, 'cat-ear', 0, 0.065, 0.15, [x, 0.6, 0.13], 'cat');
  for (const x of [0.11, 0.23])
    k.sphere(g, 'cat-eye', [0.018, 0.016, 0.008], [x, 0.47, 0.287], 'leafLight');
  k.sphere(g, 'cat-nose', [0.014, 0.01, 0.008], [0.17, 0.422, 0.3], 'terracotta');
  k.sphere(g, 'cat-muzzle', [0.065, 0.035, 0.013], [0.17, 0.4, 0.29], 'catLight');
  k.ring(
    g,
    'cat-tail',
    0.26,
    0.045,
    [-0.02, 0.3, 0.005],
    'catLight',
    [Math.PI / 2, 0.25, 0],
    Math.PI * 1.4,
  );
  for (let i = 0; i < 3; i++)
    k.box(g, 'cat-stripe', [0.025, 0.009, 0.2], [-0.12 + i * 0.09, 0.477, -0.04], 'catLight', {
      shadow: false,
    });
  return g;
}
