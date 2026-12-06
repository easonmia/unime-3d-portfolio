// 几何画廊，不将说明标注或业务正文贴到模型上。
import type { ModelKit } from '../model/kit';

export function createProjectWall(k: ModelKit) {
  const g = k.group('project-wall');
  k.box(g, 'gallery-frame', [4.15, 1.63, 0.13], [0, 0, 0], 'oakDark');
  k.box(g, 'project-board', [4.02, 1.5, 0.04], [0, 0, 0.075], 'oakLight');
  for (const y of [-0.77, 0.77])
    k.box(g, 'gallery-light', [4.03, 0.016, 0.02], [0, y, 0.084], 'amber', {
      glow: 1.4,
      shadow: false,
    });
  return g;
}
