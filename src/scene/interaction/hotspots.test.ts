// 真实模型的子网格解析、未知动作拒绝与允许路由，覆盖交互边界。
import { describe, expect, it } from 'vitest';
import { createRoomObjects } from '../model/createRoomModel';
import { Group } from 'three';
import { dispatchHotspotAction, hotspots, isHotspotId } from './hotspots';
import { pickHotspot } from './pickHotspot';

describe('registered mesh actions', () => {
  it.each([
    ['project-board', 'project-wall', 'projects'],
    ['book-0-0', 'bookshelf', 'library'],
    ['screen-pricing-screen', 'screen-pricing', 'pricing'],
    ['monitor-welcome-screen', 'screen-welcome', 'about'],
    ['screen-developer-screen', 'screen-developer', 'skills'],
    ['tablet-screen', 'tablet-resume', 'resume'],
    ['cat-body', 'uni-cat', 'uni'],
    ['basketball', 'basketball', 'hobbies'],
    ['basketball-seam', 'basketball', 'hobbies'],
    ['volleyball', 'volleyball', 'hobbies'],
    ['gym-post-0', 'gym-rack', 'hobbies'],
    ['window-environment', 'window-environment', 'environment'],
  ])('selects %s independently', (meshName, expectedId, expectedPanel) => {
    const root = new Group();
    root.add(...createRoomObjects());
    const mesh = root.getObjectByName(meshName);
    expect(mesh).toBeDefined();
    if (!mesh) return;
    const id = pickHotspot(mesh);
    expect(id).toBe(expectedId);
    expect(id && hotspots[id].action).toEqual({ type: 'open-panel', panel: expectedPanel });
  });

  it('does not turn unregistered walls, floors or prototype keys into actions', () => {
    const root = new Group();
    root.add(...createRoomObjects());
    const floor = root.getObjectByName('office-floor');
    expect(floor && pickHotspot(floor)).toBeUndefined();
    for (const id of ['__proto__', 'constructor', '', null, 42])
      expect(isHotspotId(id)).toBe(false);
  });

  it('dispatches only registered panels and exact internal routes', () => {
    const opened: string[] = [];
    const visited: string[] = [];
    const handlers = {
      openPanel: (id: string) => opened.push(id),
      navigate: (path: string) => visited.push(path),
    };
    expect(dispatchHotspotAction({ type: 'open-panel', panel: 'projects' }, handlers)).toBe(true);
    expect(dispatchHotspotAction({ type: 'navigate', path: '/resume' }, handlers)).toBe(true);
    for (const action of [
      null,
      'eval',
      {},
      { type: 'eval', code: 'alert(1)' },
      { type: 'open-panel', panel: '__proto__' },
      { type: 'navigate', path: 'javascript:alert(1)' },
      { type: 'navigate', path: '//example.com' },
      { type: 'navigate', path: '/unknown' },
      Object.create({ type: 'open-panel', panel: 'projects' }),
    ]) {
      expect(dispatchHotspotAction(action, handlers)).toBe(false);
    }
    expect(opened).toEqual(['projects']);
    expect(visited).toEqual(['/resume']);
  });
});
