// 可独立点击的真实书体与铰链封面；资源标题仍由 HTML 呈现。
import type { Group } from 'three';
import type { ModelKit } from '../model/kit';
import { bookRest, libraryBooks } from '../config/libraryBooks';

export function addLibraryVolumes(k: ModelKit, shelf: Group) {
  for (const book of libraryBooks) {
    const volume = k.group(book.hotspot, [book.x, bookRest.y, bookRest.z]);
    shelf.add(volume);
    k.box(volume, `book-pages-${book.id}`, [0.158, 0.425, 0.22], [0, 0, 0], 'cream');
    k.box(volume, 'book-back-cover', [0.18, 0.45, 0.018], [0, 0, -0.12], book.color);
    k.box(volume, 'book-spine', [0.025, 0.45, 0.25], [-0.088, 0, 0], book.color);
    const cover = k.group(`book-cover-${book.id}`, [-0.09, 0, 0.12]);
    volume.add(cover);
    k.box(cover, 'book-front-cover', [0.18, 0.45, 0.018], [0.09, 0, 0], book.color);
    k.box(cover, 'book-cover-band', [0.13, 0.14, 0.003], [0.09, 0.035, 0.012], 'cream', {
      shadow: false,
    });
    k.box(cover, 'book-cover-mark', [0.06, 0.008, 0.004], [0.09, -0.095, 0.013], 'cream', {
      shadow: false,
    });
  }
}
