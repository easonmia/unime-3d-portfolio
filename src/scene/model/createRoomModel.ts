// 组装模块化几何对象；相机观察只改变视图，不重新生成空间或远景。
import type { Group } from 'three';
import { placements, type SceneObjectId } from '../config/sceneConfig';
import { createKit } from './kit';
import { createRoomShell } from '../objects/RoomShell';
import { createProjectWall } from '../objects/ProjectWall';
import { createDesk } from '../objects/Desk';
import { createBookshelf } from '../objects/Bookshelf';
import { createGym } from '../objects/GymArea';
import { createTerrace } from '../objects/WindowTerrace';
import { createCat } from '../objects/UniCat';
import { createAuckland } from '../objects/AucklandSkyline';

export function createRoomObjects(): Group[] {
  const k = createKit();
  const objects = [
    createRoomShell(k),
    createProjectWall(k),
    createDesk(k),
    createBookshelf(k),
    createGym(k),
    createTerrace(k),
    createCat(k),
    createAuckland(k),
  ];
  for (const object of objects) object.position.set(...placements[object.name as SceneObjectId]);
  return objects;
}
