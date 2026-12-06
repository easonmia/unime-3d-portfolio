import { MathUtils, type Group } from 'three';
import { bookRest, libraryBooks, type LibraryBookId } from '../config/libraryBooks';

// 从当前显示值阻尼逼近新目标；快速改选不排队，也不先跳到旧动画终点。
export function animateLibraryBooks(
  shelf: Group,
  selected: LibraryBookId | null,
  hovered: LibraryBookId | null,
  delta: number,
  reducedMotion: boolean,
): boolean {
  let moving = false;
  function step(current: number, target: number) {
    if (reducedMotion || Math.abs(current - target) < 0.0001) return target;
    const next = MathUtils.damp(current, target, 9, Math.min(delta, 0.05));
    if (Math.abs(next - target) >= 0.0001) moving = true;
    return next;
  }
  for (const book of libraryBooks) {
    const object = shelf.getObjectByName(book.hotspot);
    const cover = shelf.getObjectByName(`book-cover-${book.id}`);
    if (!object || !cover) continue;
    const active = selected === book.id;
    object.position.z = step(
      object.position.z,
      bookRest.z + (active ? 0.47 : hovered === book.id ? 0.065 : 0),
    );
    object.position.y = step(object.position.y, bookRest.y + (active ? 0.04 : 0));
    object.rotation.y = step(object.rotation.y, active ? -0.16 : 0);
    cover.rotation.y = step(cover.rotation.y, active ? -1.22 : 0);
  }
  return moving;
}
