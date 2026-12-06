import { Group } from 'three';
import { expect, it } from 'vitest';
import { createRoomObjects } from '../model/createRoomModel';

it('builds four separate shelf volumes with hinged covers instead of picture cards', () => {
  const shelf = createRoomObjects().find((object) => object.name === 'bookshelf');
  for (const category of ['components', 'sections', 'snippets', 'docs']) {
    const book = shelf?.getObjectByName(`library-book-${category}`);
    expect(book).toBeInstanceOf(Group);
    expect(book?.getObjectByName(`book-cover-${category}`)).toBeInstanceOf(Group);
    expect(book?.getObjectByName(`book-pages-${category}`)).toBeDefined();
  }
});
