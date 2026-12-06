// 共享几何/材质缓存与小型建模工具；所有对象保留独立网格和可读名称。
import {
  BoxGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  SphereGeometry,
  TorusGeometry,
  Vector3,
  type BufferGeometry,
  type Object3D,
  type Texture,
} from 'three';
import { palette, type SceneColor } from '../config/palette';
import type { Point3 } from '../config/sceneConfig';

interface Finish {
  glow?: number;
  opacity?: number;
  metal?: number;
  shadow?: boolean;
}
export function createKit() {
  const geometries = new Map<string, BufferGeometry>();
  const materials = new Map<string, MeshStandardMaterial>();
  function geometry(key: string, make: () => BufferGeometry) {
    let found = geometries.get(key);
    if (!found) {
      found = make();
      geometries.set(key, found);
    }
    return found;
  }
  function material(color: SceneColor, finish: Finish = {}) {
    const key = `${color}/${finish.glow ?? 0}/${finish.opacity ?? 1}/${finish.metal ?? 0}`;
    let found = materials.get(key);
    if (!found) {
      found = new MeshStandardMaterial({
        color: palette[color],
        roughness: finish.metal ? 0.36 : 0.76,
        metalness: finish.metal ?? 0,
        emissive: finish.glow ? palette[color] : palette.black,
        emissiveIntensity: finish.glow ?? 0,
        transparent: finish.opacity !== undefined,
        opacity: finish.opacity ?? 1,
        depthWrite: finish.opacity === undefined,
      });
      found.name = `scene-${color}`;
      found.userData.semanticRole = color;
      materials.set(key, found);
    }
    return found;
  }
  function mesh(
    parent: Object3D,
    name: string,
    shape: BufferGeometry,
    size: Point3,
    position: Point3,
    color: SceneColor,
    finish: Finish = {},
    rotation: Point3 = [0, 0, 0],
  ) {
    const object = new Mesh(shape, material(color, finish));
    object.name = name;
    object.position.set(...position);
    object.scale.set(...size);
    object.rotation.set(...rotation);
    object.castShadow = finish.shadow !== false && finish.opacity === undefined;
    object.receiveShadow = true;
    parent.add(object);
    return object;
  }
  return {
    material,
    group(name: string, position: Point3 = [0, 0, 0]) {
      const group = new Group();
      group.name = name;
      group.position.set(...position);
      return group;
    },
    box(
      parent: Object3D,
      name: string,
      size: Point3,
      position: Point3,
      color: SceneColor,
      finish: Finish = {},
      rotation: Point3 = [0, 0, 0],
    ) {
      return mesh(
        parent,
        name,
        geometry('box', () => new BoxGeometry(1, 1, 1)),
        size,
        position,
        color,
        finish,
        rotation,
      );
    },
    sphere(
      parent: Object3D,
      name: string,
      size: Point3,
      position: Point3,
      color: SceneColor,
      finish: Finish = {},
    ) {
      return mesh(
        parent,
        name,
        geometry('sphere', () => new SphereGeometry(1, 16, 12)),
        size,
        position,
        color,
        finish,
      );
    },
    cylinder(
      parent: Object3D,
      name: string,
      top: number,
      bottom: number,
      height: number,
      position: Point3,
      color: SceneColor,
      rotation: Point3 = [0, 0, 0],
      finish: Finish = {},
    ) {
      return mesh(
        parent,
        name,
        geometry(
          `cylinder/${top}/${bottom}/${height}`,
          () => new CylinderGeometry(top, bottom, height, 20),
        ),
        [1, 1, 1],
        position,
        color,
        finish,
        rotation,
      );
    },
    ring(
      parent: Object3D,
      name: string,
      radius: number,
      tube: number,
      position: Point3,
      color: SceneColor,
      rotation: Point3 = [0, 0, 0],
      arc = Math.PI * 2,
    ) {
      return mesh(
        parent,
        name,
        geometry(
          `ring/${radius}/${tube}/${arc}`,
          () => new TorusGeometry(radius, tube, 6, 32, arc),
        ),
        [1, 1, 1],
        position,
        color,
        {},
        rotation,
      );
    },
    beam(
      parent: Object3D,
      name: string,
      start: Point3,
      end: Point3,
      radius: number,
      color: SceneColor,
    ) {
      const a = new Vector3(...start);
      const b = new Vector3(...end);
      const delta = b.clone().sub(a);
      const object = mesh(
        parent,
        name,
        geometry('beam', () => new CylinderGeometry(1, 1, 1, 8)),
        [radius, delta.length(), radius],
        a.add(b).multiplyScalar(0.5).toArray(),
        color,
      );
      // 圆柱默认沿 Y 轴；将其转到两端点方向，避免手写欧拉角导致斜撑错位。
      object.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), delta.normalize());
      return object;
    },
  };
}
export type ModelKit = ReturnType<typeof createKit>;

export function disposeObjects(objects: Object3D[]) {
  const geometries = new Set<BufferGeometry>();
  const materials = new Set<MeshStandardMaterial>();
  for (const object of objects)
    object.traverse((child) => {
      if (child instanceof Mesh) {
        geometries.add(child.geometry);
        const list = Array.isArray(child.material) ? child.material : [child.material];
        for (const m of list) if (m instanceof MeshStandardMaterial) materials.add(m);
      }
    });
  geometries.forEach((g) => g.dispose());
  const maps = new Set<Texture>();
  materials.forEach((m) => {
    if (m.map) maps.add(m.map);
    m.dispose();
  });
  maps.forEach((map) => map.dispose());
}
