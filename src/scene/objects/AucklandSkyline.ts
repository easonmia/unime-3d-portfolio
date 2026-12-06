// 固定的奥克兰风格远景示意；所有轮廓确定生成，不随重绘或天气随机更换。
import type { ModelKit } from '../model/kit';

const buildings = [
  [-1.25, -0.25, 0.35, 1.03],
  [-0.82, -0.35, 0.32, 1.46],
  [-0.35, -0.3, 0.34, 0.8],
  [0.42, -0.25, 0.27, 1.2],
  [0.8, -0.16, 0.35, 0.97],
  [1.15, -0.38, 0.24, 1.36],
] as const;

export function createAuckland(k: ModelKit) {
  const g = k.group('auckland-skyline');
  // 海港和低山仍为实际几何，当前只是可替换的地理构图示意。
  k.box(g, 'harbour-water', [4, 0.025, 2.1], [0, 0.05, -0.2], 'sea', { shadow: false });
  k.sphere(g, 'distant-island', [1.75, 0.21, 0.35], [0.4, 0.1, -1.18], 'hill', { shadow: false });
  for (let i = 0; i < buildings.length; i++) {
    const [x, z, w, h] = buildings[i]!;
    k.box(
      g,
      `auckland-building-${i}`,
      [w, h, 0.3],
      [x, h / 2 + 0.08, z],
      i % 2 ? 'city' : 'cityLight',
      { shadow: false },
    );
    for (let row = 0; row < Math.floor(h / 0.13); row++)
      for (let col = 0; col < 2; col++) {
        k.box(
          g,
          'city-window',
          [0.05, 0.045, 0.008],
          [x - w * 0.23 + col * w * 0.45, 0.19 + row * 0.13, z + 0.154],
          'window',
          { shadow: false },
        );
      }
  }
  k.cylinder(g, 'sky-tower-shaft', 0.044, 0.075, 2.65, [0, 1.4, 0.12], 'cityLight', [0, 0, 0], {
    shadow: false,
  });
  k.cylinder(g, 'sky-tower-support', 0.055, 0.2, 0.4, [0, 0.28, 0.12], 'cityLight', [0, 0, 0], {
    shadow: false,
  });
  k.cylinder(
    g,
    'sky-tower-lower-crown',
    0.17,
    0.095,
    0.11,
    [0, 2.36, 0.12],
    'cityLight',
    [0, 0, 0],
    { shadow: false },
  );
  k.cylinder(g, 'sky-tower-observation', 0.15, 0.17, 0.11, [0, 2.47, 0.12], 'steel', [0, 0, 0], {
    shadow: false,
  });
  k.cylinder(g, 'sky-tower-crown', 0.07, 0.15, 0.11, [0, 2.58, 0.12], 'cityLight', [0, 0, 0], {
    shadow: false,
  });
  k.cylinder(g, 'sky-tower-top-ring', 0.09, 0.09, 0.055, [0, 2.77, 0.12], 'cityLight', [0, 0, 0], {
    shadow: false,
  });
  k.cylinder(g, 'sky-tower-antenna', 0.008, 0.025, 0.75, [0, 3.16, 0.12], 'silver', [0, 0, 0], {
    shadow: false,
  });
  return g;
}
