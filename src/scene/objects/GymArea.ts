// 左侧开放运动区：架、凳、哑铃和两种球均为真实网格，顶端只有器械横杆。
import type { ModelKit } from '../model/kit';
import { addVolleyball } from './Volleyball';
import { plant } from './decor';

export function createGym(k: ModelKit) {
  const g = k.group('gym-rack');
  k.box(g, 'gym-floor', [2.9, 0.035, 4.8], [0, 0.01, 0.15], 'steel');
  for (let i = 0; i < 6; i++)
    k.box(g, 'gym-tile-seam', [0.009, 0.003, 4.78], [-1.22 + i * 0.49, 0.03, 0.15], 'silver', {
      shadow: false,
    });
  for (let i = 0; i < 7; i++)
    k.box(g, 'gym-tile-seam', [2.88, 0.003, 0.009], [0, 0.03, -1.9 + i * 0.65], 'silver', {
      shadow: false,
    });
  for (let i = 0; i < 4; i++) {
    const x = i % 2 ? 0.75 : -0.75;
    const z = i < 2 ? -1.35 : -0.1;
    k.box(g, `gym-post-${i}`, [0.07, 2.55, 0.07], [x, 1.3, z], 'dark');
    for (let h = 0; h < 7; h++)
      k.sphere(
        g,
        'rack-adjustment',
        [0.018, 0.018, 0.006],
        [x, 0.62 + h * 0.21, z + 0.04],
        'silver',
        { shadow: false },
      );
  }
  for (const z of [-1.35, -0.1])
    k.box(g, 'rack-crossbar', [1.57, 0.065, 0.065], [0, 2.55, z], 'dark');
  for (const x of [-0.75, 0.75])
    k.box(g, 'rack-depth-bar', [0.065, 0.065, 1.35], [x, 2.55, -0.73], 'dark');
  k.cylinder(g, 'barbell', 0.024, 0.024, 2.14, [0, 1.25, -0.02], 'silver', [0, 0, Math.PI / 2], {
    metal: 0.7,
  });
  for (const side of [-1, 1])
    for (let i = 0; i < 3; i++) {
      k.cylinder(
        g,
        'weight-plate',
        0.25 - i * 0.04,
        0.25 - i * 0.04,
        0.055,
        [side * (0.85 + i * 0.065), 1.25, -0.02],
        'dark',
        [0, 0, Math.PI / 2],
      );
    }
  k.box(g, 'gym-bench-seat', [0.51, 0.12, 1.35], [0, 0.48, 0.62], 'dark');
  for (const z of [0.15, 1.08]) {
    k.box(g, 'bench-leg', [0.08, 0.39, 0.08], [0, 0.24, z], 'steel');
    k.box(g, 'bench-foot', [0.62, 0.06, 0.12], [0, 0.065, z], 'steel');
  }
  k.box(g, 'gym-back-fence', [2.9, 1.1, 0.065], [0, 0.56, -2.2], 'oak');
  for (let i = 0; i < 13; i++)
    k.box(g, 'fence-slat', [0.17, 1.2, 0.09], [-1.3 + i * 0.22, 0.65, -2.16], 'oakLight');
  k.box(g, 'dumbbell-shelf', [0.4, 0.045, 1.25], [-1.1, 0.52, 0.55], 'oak');
  for (let i = 0; i < 3; i++) {
    const z = 0.12 + i * 0.4;
    k.cylinder(g, 'dumbbell-handle', 0.018, 0.018, 0.31, [-1.1, 0.63, z], 'silver', [
      0,
      0,
      Math.PI / 2,
    ]);
    for (const x of [-1.25, -0.95])
      k.cylinder(g, 'dumbbell-end', 0.085, 0.085, 0.07, [x, 0.63, z], 'dark', [0, 0, Math.PI / 2]);
  }
  k.sphere(g, 'basketball', [0.2, 0.2, 0.2], [0.99, 0.24, 1.25], 'orange');
  k.ring(g, 'basketball-seam', 0.201, 0.005, [0.99, 0.24, 1.25], 'dark');
  k.ring(g, 'basketball-seam', 0.201, 0.005, [0.99, 0.24, 1.25], 'dark', [Math.PI / 2, 0, 0]);
  addVolleyball(g);
  plant(k, g, [-1.15, 0.04, -1.7], 0.88, 'terracotta');
  return g;
}
