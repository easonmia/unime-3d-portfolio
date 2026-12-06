// 使用真实 camera-controls 模拟帧更新，捕获快速切换跳跃和重复执行命令。
import * as THREE from 'three';
import { CameraControlsImpl } from '@react-three/drei';
import { expect, it } from 'vitest';
import { createCameraDriver } from './cameraCommands';
import { cameraPose } from './cameraPresets';

CameraControlsImpl.install({ THREE });
function controls() {
  const camera = new THREE.PerspectiveCamera(38, 1.8, 0.1, 100);
  const control = new CameraControlsImpl(camera);
  control.smoothTime = 0.3;
  const pose = cameraPose('overview', 1.8);
  void control.setLookAt(...pose.position, ...pose.target, false);
  control.update(0);
  return { camera, control };
}

it('returns from a route-owned reading pose even when the event sequence is shared', () => {
  const { camera, control } = controls();
  const apply = createCameraDriver();
  apply(control, { id: 'reading', sequence: 2 }, 1.8, true);
  control.update(0);
  apply(control, { id: 'book-detail', sequence: 2 }, 1.8, true);
  control.update(0);
  expect(
    camera.position.distanceTo(new THREE.Vector3(...cameraPose('book-detail', 1.8).position)),
  ).toBeLessThan(0.001);
  control.dispose();
});

it('retargets a moving camera from its displayed position without jumping to the old destination', () => {
  const { camera, control } = controls();
  const apply = createCameraDriver();
  apply(control, { id: 'gym', sequence: 1 }, 1.8, false);
  control.update(0.04);
  const before = camera.position.clone();
  apply(control, { id: 'window', sequence: 2 }, 1.8, false);
  control.update(1 / 60);
  expect(camera.position.distanceTo(before)).toBeLessThan(1);
  control.dispose();
});

it('does not repeat a one-shot rotation when motion preference changes', () => {
  const { camera, control } = controls();
  const apply = createCameraDriver();
  const command = { id: 'overview', sequence: 1, command: 'right' } as const;
  apply(control, command, 1.8, true);
  control.update(0);
  const before = camera.position.clone();
  apply(control, command, 1.8, false);
  control.update(1);
  expect(camera.position.distanceTo(before)).toBeLessThan(0.001);
  control.dispose();
});

it('refits on resize rather than replaying the previous rotation', () => {
  const { camera, control } = controls();
  const apply = createCameraDriver();
  const command = { id: 'overview', sequence: 1, command: 'right' } as const;
  apply(control, command, 1.8, true);
  control.update(0);
  apply(control, command, 0.7, true);
  control.update(0);
  const expected = cameraPose('overview', 0.7);
  expect(camera.position.distanceTo(new THREE.Vector3(...expected.position))).toBeLessThan(0.001);
  control.dispose();
});

it('approaches an object after several full orbits without unwinding all previous turns', () => {
  const { camera, control } = controls();
  control.azimuthAngle += Math.PI * 8;
  control.update(0);
  const shown = camera.position.clone();
  const apply = createCameraDriver();
  apply(control, { id: 'bookshelf', sequence: 1 }, 1.8, false);
  expect(camera.position.distanceTo(shown)).toBeLessThan(0.001);
  let travelled = 0;
  for (let frame = 0; frame < 120; frame++) {
    const before = control.azimuthAngle;
    control.update(1 / 60);
    travelled += Math.abs(control.azimuthAngle - before);
  }
  expect(travelled).toBeLessThan(Math.PI);
  control.dispose();
});
