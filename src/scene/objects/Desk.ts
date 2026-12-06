// 工作桌、三块独立显示器、平板与椅子；屏幕只画示意图形，不编造业务内容。
import type { Group } from 'three';
import type { ModelKit } from '../model/kit';
import { deskLayout } from '../config/sceneConfig';
import { plant } from './decor';

function monitor(
  k: ModelKit,
  parent: Group,
  name: string,
  x: number,
  y: number,
  width: number,
  angle: number,
  kind: 'landscape' | 'code' | 'cards',
) {
  const g = k.group(name, [x, y, -0.17]);
  g.rotation.y = angle;
  parent.add(g);
  k.box(g, `${name}-frame`, [width, 0.7, 0.065], [0, 0, 0], 'dark');
  k.box(
    g,
    `${name}-screen`,
    [width - 0.065, 0.6, 0.014],
    [0, 0.015, 0.041],
    kind === 'code' ? 'dark' : kind === 'cards' ? 'cream' : 'sky',
    { glow: 0.18, shadow: false },
  );
  k.box(g, `${name}-chin`, [width - 0.02, 0.06, 0.02], [0, -0.31, 0.035], 'silver');
  k.box(g, 'monitor-stand', [0.065, y - 1.34, 0.045], [0, -(y - 1.34) / 2 - 0.35, -0.01], 'silver');
  k.box(g, 'monitor-foot', [0.37, 0.025, 0.22], [0, 1.065 - y, 0.015], 'silver');
  if (kind === 'code') {
    for (let row = 0; row < 9; row++) {
      k.box(
        g,
        'code-line',
        [0.18 + (row % 3) * 0.12, 0.013, 0.004],
        [-0.08 + (row % 2) * 0.05, 0.23 - row * 0.052, 0.052],
        row % 3 === 0 ? 'teal' : 'silver',
        { glow: 0.25, shadow: false },
      );
    }
  } else if (kind === 'cards') {
    k.box(g, 'screen-card-hero', [width - 0.16, 0.2, 0.004], [0, 0.15, 0.052], 'leaf', {
      shadow: false,
    });
    for (let i = 0; i < 3; i++)
      k.box(
        g,
        'screen-card',
        [0.18, 0.16, 0.004],
        [-0.23 + i * 0.23, -0.1, 0.052],
        i % 2 ? 'oakLight' : 'teal',
        { shadow: false },
      );
  } else {
    k.box(g, 'screen-horizon', [width - 0.065, 0.17, 0.008], [0, -0.19, 0.055], 'artBlue', {
      shadow: false,
    });
    k.sphere(g, 'screen-sun', [0.065, 0.065, 0.004], [0.22, 0.09, 0.056], 'amber', {
      glow: 0.5,
      shadow: false,
    });
    for (let i = 0; i < 3; i++) {
      const mountain = k.box(
        g,
        'screen-mountain',
        [0.36, 0.23, 0.004],
        [-0.35 + i * 0.34, -0.09, 0.063],
        i % 2 ? 'artGreen' : 'teal',
        { shadow: false },
      );
      mountain.rotation.z = Math.PI / 4;
    }
  }
  return g;
}

export function createDesk(k: ModelKit) {
  const g = k.group('desk');
  k.box(g, 'desk-top', [deskLayout.width, 0.1, 0.96], [deskLayout.centerX, 1, 0], 'oakLight');
  for (const x of [deskLayout.leftLegX, deskLayout.rightLegX])
    for (const z of [-0.34, 0.34]) k.box(g, 'desk-leg', [0.075, 0.96, 0.075], [x, 0.48, z], 'oak');
  k.box(g, 'drawer-cabinet', [0.64, 0.83, 0.72], [-1.27, 0.46, 0], 'cream');
  for (let i = 0; i < 3; i++) {
    k.box(g, 'drawer-front', [0.58, 0.22, 0.024], [-1.27, 0.22 + i * 0.25, 0.374], 'white');
    k.box(g, 'drawer-handle', [0.19, 0.012, 0.025], [-1.27, 0.29 + i * 0.25, 0.394], 'steel');
  }
  monitor(k, g, 'monitor-welcome', 0, 1.63, 1.24, 0, 'landscape');
  monitor(k, g, 'screen-pricing', -1.12, 1.58, 0.84, 0.13, 'cards');
  monitor(k, g, 'screen-developer', 1.12, 1.61, 0.84, -0.14, 'code');
  const tablet = k.group('tablet-resume', [1.34, 1.2, 0.3]);
  tablet.rotation.x = -0.38;
  g.add(tablet);
  k.box(tablet, 'tablet-frame', [0.44, 0.34, 0.03], [0, 0, 0], 'dark');
  k.box(tablet, 'tablet-screen', [0.4, 0.3, 0.006], [0, 0, 0.02], 'cream', { shadow: false });
  k.sphere(tablet, 'tablet-avatar', [0.055, 0.055, 0.004], [-0.1, 0.06, 0.024], 'teal');
  for (let i = 0; i < 3; i++)
    k.box(tablet, 'tablet-line', [0.15, 0.012, 0.004], [0.07, 0.07 - i * 0.045, 0.025], 'silver', {
      shadow: false,
    });
  k.box(g, 'keyboard-base', [0.67, 0.025, 0.23], [0, 1.067, 0.25], 'silver');
  for (let row = 0; row < 3; row++)
    for (let col = 0; col < 10; col++)
      k.box(
        g,
        'keyboard-key',
        [0.046, 0.01, 0.046],
        [-0.28 + col * 0.062, 1.084, 0.18 + row * 0.06],
        'cream',
        { shadow: false },
      );
  k.sphere(g, 'mouse', [0.065, 0.018, 0.1], [0.55, 1.075, 0.25], 'silver');
  for (const x of [-0.78, 0.8]) {
    k.box(g, 'speaker', [0.18, 0.28, 0.16], [x, 1.19, -0.06], 'dark');
    k.cylinder(g, 'speaker-cone', 0.058, 0.058, 0.008, [x, 1.18, 0.025], 'steel', [
      Math.PI / 2,
      0,
      0,
    ]);
  }
  k.cylinder(g, 'mug', 0.06, 0.05, 0.12, [-0.7, 1.12, 0.29], 'cream');
  k.ring(g, 'mug-handle', 0.045, 0.012, [-0.775, 1.12, 0.29], 'cream', [0, 0, 0]);
  k.cylinder(g, 'lamp-base', 0.13, 0.14, 0.025, [1.55, 1.064, -0.2], 'steel');
  k.beam(g, 'lamp-arm', [1.55, 1.07, -0.2], [1.6, 1.7, -0.25], 0.025, 'steel');
  k.beam(g, 'lamp-neck', [1.6, 1.7, -0.25], [1.35, 1.77, -0.18], 0.02, 'steel');
  k.cylinder(g, 'lamp-shade', 0.055, 0.14, 0.16, [1.33, 1.69, -0.18], 'steel');
  k.cylinder(g, 'lamp-bulb', 0.105, 0.105, 0.006, [1.33, 1.607, -0.18], 'amber', [0, 0, 0], {
    glow: 1.2,
  });
  plant(k, g, [-1.6, 1.05, -0.15], 0.35, 'terracotta');
  const chair = k.group('chair', [0, 0, 1.05]);
  g.add(chair);
  k.cylinder(chair, 'chair-column', 0.035, 0.035, 0.44, [0, 0.32, 0], 'steel');
  k.box(chair, 'chair-seat', [0.6, 0.1, 0.57], [0, 0.61, 0], 'steel');
  k.box(chair, 'chair-back-rim', [0.64, 0.74, 0.075], [0, 1.02, 0.29], 'steel');
  k.box(chair, 'chair-back-mesh', [0.54, 0.62, 0.013], [0, 1.03, 0.335], 'dark');
  for (let i = 0; i < 7; i++)
    k.box(
      chair,
      'chair-mesh-slat',
      [0.012, 0.59, 0.008],
      [-0.23 + i * 0.077, 1.03, 0.345],
      'silver',
      { shadow: false },
    );
  for (const x of [-0.36, 0.36]) {
    k.box(chair, 'chair-arm', [0.07, 0.045, 0.38], [x, 0.82, 0], 'steel');
    k.box(chair, 'chair-arm-post', [0.04, 0.18, 0.04], [x, 0.71, 0.12], 'steel');
  }
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 0.4;
    const x = Math.cos(a) * 0.37;
    const z = Math.sin(a) * 0.37;
    k.beam(chair, 'chair-spoke', [0, 0.14, 0], [x, 0.1, z], 0.026, 'steel');
    k.sphere(chair, 'chair-wheel', [0.045, 0.055, 0.045], [x, 0.065, z], 'dark');
  }
  return g;
}
