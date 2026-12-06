// 右侧玻璃与植物露台；透明玻璃不拦截射线，不出现健身器械。
import type { ModelKit } from '../model/kit';
import { plant } from './decor';

export function createTerrace(k: ModelKit) {
  const g = k.group('window-environment');
  k.box(g, 'terrace-floor', [1.7, 0.04, 4.8], [0, 0.005, 0], 'cream');
  for (let i = 0; i < 3; i++)
    k.box(g, 'terrace-tile-line', [0.008, 0.003, 4.75], [-0.55 + i * 0.55, 0.027, 0], 'stone', {
      shadow: false,
    });
  for (let i = 0; i < 9; i++)
    k.box(g, 'terrace-tile-line', [1.65, 0.003, 0.008], [0, 0.027, -2.15 + i * 0.53], 'stone', {
      shadow: false,
    });
  k.box(g, 'window-frame-top', [0.16, 0.18, 4.8], [-0.8, 3.24, 0], 'oak');
  k.box(g, 'window-sill', [0.14, 0.08, 4.8], [-0.8, 0.07, 0], 'oakDark');
  for (const z of [-2.3, 0, 2.3])
    k.box(g, 'window-mullion', [0.075, 3.2, 0.065], [-0.8, 1.64, z], 'oakDark');
  for (const z of [-1.15, 1.15]) {
    const glass = k.box(g, 'window-glass', [0.008, 3.03, 2.22], [-0.81, 1.64, z], 'sky', {
      opacity: 0.065,
      shadow: false,
    });
    glass.raycast = () => {};
  }
  k.box(g, 'terrace-rail', [0.045, 0.045, 4.65], [0.78, 0.82, 0], 'oakDark');
  for (const z of [-2.25, 0, 2.25])
    k.box(g, 'terrace-rail-post', [0.045, 0.8, 0.045], [0.78, 0.4, z], 'oakDark');
  plant(k, g, [0.35, 0.04, -1.9], 1.35, 'terracotta');
  plant(k, g, [0.33, 0.04, 1.8], 1.05);
  plant(k, g, [0.45, 0.04, 0.7], 0.65, 'terracotta');
  return g;
}
