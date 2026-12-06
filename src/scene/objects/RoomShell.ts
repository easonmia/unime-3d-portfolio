// 中央工作室与地板；左侧不生成屋顶，前沿开放以便观察内部。
import { BoxGeometry, InstancedMesh, Matrix4 } from 'three';
import { platformLayout } from '../config/sceneConfig';
import type { ModelKit } from '../model/kit';
import { plant } from './decor';

export function createRoomShell(k: ModelKit) {
  const g = k.group('room-shell');
  k.box(
    g,
    'platform',
    [platformLayout.width, 0.28, 4.8],
    [platformLayout.centerX, -0.17, 0],
    'stone',
  );
  k.box(g, 'office-floor', [5.5, 0.04, 4.8], [0, -0.01, 0], 'oak');
  // 实例化木板减少地板 draw calls；固定交错排列保持参考方向。
  for (const [index, color] of (['plank1', 'plank2', 'plank3'] as const).entries()) {
    const transforms: Matrix4[] = [];
    for (let row = 0; row < 24; row++)
      for (let col = 0; col < 4; col++) {
        if ((row + col) % 3 === index)
          transforms.push(
            new Matrix4()
              .makeScale(1.36, 0.018, 0.195)
              .setPosition(-2.04 + col * 1.37, 0.021, -2.3 + row * 0.2),
          );
      }
    const floor = new InstancedMesh(new BoxGeometry(1, 1, 1), k.material(color), transforms.length);
    transforms.forEach((matrix, i) => floor.setMatrixAt(i, matrix));
    floor.name = `wood-planks-${index}`;
    floor.receiveShadow = true;
    g.add(floor);
  }
  k.box(g, 'back-wall', [5.5, 3.3, 0.16], [0, 1.65, -2.43], 'plaster');
  k.box(g, 'back-skirting', [5.5, 0.16, 0.08], [0, 0.1, -2.31], 'oakDark');
  k.box(g, 'office-cornice', [5.65, 0.2, 0.45], [0, 3.25, -2.25], 'plaster');
  for (let i = 0; i < 3; i++)
    k.cylinder(
      g,
      'ceiling-light',
      0.055,
      0.055,
      0.015,
      [-1.8 + i * 1.8, 3.14, -2.2],
      'amber',
      [0, 0, 0],
      { glow: 1.2 },
    );
  k.box(g, 'rug', [3.4, 0.026, 2.25], [0, 0.058, 0.8], 'rug');
  for (let i = 0; i < 18; i++)
    k.box(g, 'rug-weave', [0.018, 0.004, 2.19], [-1.57 + i * 0.185, 0.073, 0.8], 'rugLine', {
      shadow: false,
    });
  for (const z of [-0.21, 1.81])
    k.box(g, 'rug-border', [3.25, 0.005, 0.025], [0, 0.074, z], 'rugLine', { shadow: false });
  plant(k, g, [-1.95, 0.035, -1.85], 1.25);
  plant(k, g, [2.4, 0.035, -1.65], 1.25, 'terracotta');
  return g;
}
