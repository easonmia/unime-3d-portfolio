// 植物、书本与图画的可复用几何；固定排列，不在重新渲染时随机变化。
import { Mesh, Shape, ShapeGeometry, type Group } from 'three';
import type { ModelKit } from '../model/kit';
import type { Point3 } from '../config/sceneConfig';
import type { SceneColor } from '../config/palette';

export function plant(
  k: ModelKit,
  parent: Group,
  position: Point3,
  scale = 1,
  pot: SceneColor = 'cream',
) {
  const g = k.group('plant', position);
  g.scale.setScalar(scale);
  parent.add(g);
  k.cylinder(g, 'plant-pot', 0.2, 0.14, 0.34, [0, 0.17, 0], pot);
  k.cylinder(g, 'plant-soil', 0.18, 0.18, 0.02, [0, 0.345, 0], 'soil');
  for (let i = 0; i < 9; i++) {
    const angle = i * 2.4;
    const height = 0.65 + (i % 3) * 0.14;
    const x = Math.sin(angle) * (0.14 + (i % 2) * 0.1);
    const z = Math.cos(angle) * 0.21;
    k.beam(g, 'plant-stem', [0, 0.3, 0], [x, height, z], 0.012, 'leafDark');
    const leaf = k.sphere(
      g,
      'plant-leaf',
      [0.09, 0.26, 0.045],
      [x, height, z],
      i % 3 === 0 ? 'leafLight' : 'leaf',
    );
    leaf.rotation.set(Math.cos(angle) * 0.7, angle, Math.sin(angle) * 0.7);
  }
  return g;
}

export function picture(
  k: ModelKit,
  parent: Group,
  position: Point3,
  width: number,
  height: number,
  variation = 0,
) {
  const g = k.group('framed-art', position);
  parent.add(g);
  k.box(g, 'art-frame', [width, height, 0.06], [0, 0, 0], 'oakLight');
  k.box(g, 'art-mat', [width - 0.045, height - 0.045, 0.018], [0, 0, 0.035], 'cream', {
    shadow: false,
  });
  k.box(
    g,
    'art-sky',
    [width - 0.12, height - 0.12, 0.01],
    [0, 0, 0.048],
    variation % 2 ? 'artRose' : 'artBlue',
    { shadow: false },
  );
  const shape = new Shape();
  const w = width - 0.12;
  const h = height - 0.12;
  shape.moveTo(-w / 2, -h / 2);
  shape.lineTo(-w / 2, -h * 0.1);
  shape.lineTo(-w * 0.17, h * 0.29);
  shape.lineTo(w * 0.08, -h * 0.08);
  shape.lineTo(w * 0.27, h * 0.12);
  shape.lineTo(w / 2, -h * 0.12);
  shape.lineTo(w / 2, -h / 2);
  shape.closePath();
  const mountain = new Mesh(
    new ShapeGeometry(shape),
    k.material(variation % 2 ? 'artBlue' : 'artGreen'),
  );
  mountain.name = 'art-mountains';
  mountain.position.z = 0.058;
  g.add(mountain);
  k.sphere(
    g,
    'art-sun',
    [height * 0.07, height * 0.07, 0.003],
    [width * 0.2, height * 0.2, 0.061],
    'amber',
    { shadow: false },
  );
  return g;
}
