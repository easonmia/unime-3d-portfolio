// 可替换的木质书架、书本和装饰物；分隔左运动区和工作室。
import type { ModelKit } from '../model/kit';
import { plant } from './decor';
import { addLibraryVolumes } from './LibraryVolumes';

export function createBookshelf(k: ModelKit) {
  const g = k.group('bookshelf');
  k.box(g, 'bookcase-back', [0.95, 2.8, 0.08], [0, 1.4, -0.24], 'oakDark');
  for (const x of [-0.5, 0.5]) k.box(g, 'bookcase-side', [0.075, 2.88, 0.53], [x, 1.44, 0], 'oak');
  for (let row = 0; row < 6; row++) {
    const y = 0.12 + row * 0.54;
    k.box(g, `bookcase-shelf-${row}`, [1.06, 0.06, 0.57], [0, y, 0], 'oakLight');
    if (row < 5 && row !== 2)
      for (let i = 0; i < (row % 2 ? 6 : 4); i++) {
        const height = 0.25 + ((row + i) % 3) * 0.05;
        k.box(
          g,
          `book-${row}-${i}`,
          [0.065 + (i % 2) * 0.014, height, 0.22],
          [-0.36 + i * 0.105, y + height / 2 + 0.03, 0.1],
          (['cream', 'teal', 'terracotta', 'leafDark'] as const)[(i + row) % 4] ?? 'cream',
        );
        k.box(
          g,
          'book-spine-band',
          [0.045, 0.012, 0.004],
          [-0.36 + i * 0.105, y + height * 0.65, 0.213],
          'cream',
          { shadow: false },
        );
      }
  }
  addLibraryVolumes(k, g);
  plant(k, g, [0.25, 2.86, 0], 0.68, 'terracotta');
  plant(k, g, [0.28, 2.32, 0.1], 0.35);
  k.sphere(g, 'shelf-teddy-body', [0.13, 0.17, 0.1], [-0.25, 3.02, 0.08], 'oakLight');
  k.sphere(g, 'shelf-teddy-head', [0.12, 0.12, 0.1], [-0.25, 3.21, 0.08], 'oakLight');
  for (const x of [-0.34, -0.16])
    k.sphere(g, 'shelf-teddy-ear', [0.045, 0.045, 0.045], [x, 3.3, 0.08], 'oakLight');
  return g;
}
