// 用真实 Three 几何和射线验证空间关系，不用图片或伪 Canvas 代替三维行为。
import { describe, expect, it } from 'vitest';
import { Box3, Group, Mesh, Raycaster, Vector3 } from 'three';
import { createRoomObjects } from './model/createRoomModel';
import { cameraPose, type CameraPresetId } from './camera/cameraPresets';

function model() {
  const root = new Group();
  root.add(...createRoomObjects());
  root.updateMatrixWorld(true);
  return root;
}

describe('real room geometry', () => {
  it.each(['overview', 'office'] as CameraPresetId[])(
    'leaves the left gallery area visible from %s',
    (view) => {
      const root = model();
      const origin = new Vector3(...cameraPose(view, 1.8).position);
      const target = new Vector3(-1.85, 2, -2.15);
      const ray = new Raycaster(origin, target.clone().sub(origin).normalize());
      let owner = ray.intersectObject(root, true)[0]?.object;
      while (owner?.parent && owner.parent !== root) owner = owner.parent;
      expect(owner?.name).toBe('project-wall');
    },
  );

  it('extends the desktop left beyond the gallery without extending the right end', () => {
    const root = model();
    const top = root.getObjectByName('desk-top');
    const board = root.getObjectByName('project-board');
    expect(top).toBeDefined();
    expect(board).toBeDefined();
    if (!top || !board) return;
    const desktop = new Box3().setFromObject(top);
    const gallery = new Box3().setFromObject(board);
    expect(desktop.min.x).toBeLessThan(gallery.min.x);
    expect(desktop.max.x).toBeLessThan(gallery.max.x);
  });

  it.each([
    'desk-top',
    'monitor-welcome-screen',
    'bookcase-shelf-0',
    'gym-post-0',
    'cat-body',
    'sky-tower-shaft',
  ])('creates %s as an independent mesh', (name) => {
    const root = model();
    const object = root.getObjectByName(name);
    expect(object).toBeInstanceOf(Mesh);
    if (!(object instanceof Mesh)) return;
    expect(object.geometry.getAttribute('position').count).toBeGreaterThan(0);
  });

  it('keeps the gym left and terrace right, with no gym roof or right-side rack', () => {
    const root = model();
    const gym = root.getObjectByName('gym-rack');
    const terrace = root.getObjectByName('window-environment');
    expect(gym?.getWorldPosition(new Vector3()).x).toBeLessThan(-2);
    expect(terrace?.getWorldPosition(new Vector3()).x).toBeGreaterThan(2);
    expect(root.getObjectByName('gym-roof')).toBeUndefined();
    expect(terrace?.getObjectByName('gym-post-0')).toBeUndefined();
  });

  it('resolves screen and rear gallery intersections at different depths', () => {
    const root = model();
    const screen = root.getObjectByName('monitor-welcome-screen');
    expect(screen).toBeInstanceOf(Mesh);
    if (!screen) return;
    const center = screen.getWorldPosition(new Vector3());
    const ray = new Raycaster(center.clone().add(new Vector3(0, 0, 5)), new Vector3(0, 0, -1));
    const hits = ray.intersectObject(root, true);
    const front = hits.find((hit) => hit.object.name === 'monitor-welcome-screen');
    const rear = hits.find((hit) => hit.object.name === 'project-board');
    expect(front).toBeDefined();
    expect(rear).toBeDefined();
    expect(front?.distance).toBeLessThan(rear?.distance ?? 0);
  });

  it('preserves exterior identities and transforms during room inspection', () => {
    const root = model();
    const tower = root.getObjectByName('sky-tower-shaft');
    expect(tower).toBeInstanceOf(Mesh);
    if (!tower) return;
    const before = tower.matrixWorld.clone();
    const id = tower.uuid;
    // 相机观察与更新不能重新生成城市或修改世界对象。
    root.updateMatrixWorld(true);
    expect(root.getObjectByName('sky-tower-shaft')?.uuid).toBe(id);
    expect(tower.matrixWorld.equals(before)).toBe(true);
  });
});
