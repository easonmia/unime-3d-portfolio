import type { Object3D } from 'three';
import { isHotspotId, type HotspotId } from './hotspots';

// 从实际命中的网格向上找，屏幕/平板/球优先于包含它的整个区域。
export function pickHotspot(object: Object3D): HotspotId | undefined {
  let current: Object3D | null = object;
  while (current) {
    const id =
      current.name === 'monitor-welcome'
        ? 'screen-welcome'
        : current.name === 'basketball-seam'
          ? 'basketball'
          : current.name;
    if (isHotspotId(id)) return id;
    current = current.parent;
  }
}
