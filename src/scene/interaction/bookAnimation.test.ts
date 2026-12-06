import { expect, it } from 'vitest';
import { createRoomObjects } from '../model/createRoomModel';
import { animateLibraryBooks } from './bookAnimation';

it('pulls out and opens the selected real book and restores it after retarget', () => {
  const objects = createRoomObjects();
  const shelf = objects.find((object) => object.name === 'bookshelf');
  if (!shelf) throw new Error('Missing bookshelf');
  const volume = shelf.getObjectByName('library-book-components');
  const cover = shelf.getObjectByName('book-cover-components');
  if (!volume || !cover) throw new Error('Missing book meshes');
  const rest = volume.position.z;
  for (let frame = 0; frame < 120; frame++)
    animateLibraryBooks(shelf, 'components', null, 1 / 60, false);
  expect(volume.position.z).toBeGreaterThan(rest + 0.3);
  expect(cover.rotation.y).toBeLessThan(-0.9);
  const shown = volume.position.z;
  animateLibraryBooks(shelf, 'docs', null, 1 / 60, false);
  expect(Math.abs(volume.position.z - shown)).toBeLessThan(0.1);
  for (let frame = 0; frame < 120; frame++) animateLibraryBooks(shelf, null, null, 1 / 60, false);
  expect(volume.position.z).toBeCloseTo(rest, 3);
  expect(cover.rotation.y).toBeCloseTo(0, 3);
});

it('applies book changes immediately when reduced motion is requested', () => {
  const shelf = createRoomObjects().find((object) => object.name === 'bookshelf');
  if (!shelf) throw new Error('Missing bookshelf');
  const moving = animateLibraryBooks(shelf, 'docs', null, 1 / 60, true);
  expect(shelf.getObjectByName('book-cover-docs')?.rotation.y).toBeLessThan(-0.9);
  expect(moving).toBe(false);
});
