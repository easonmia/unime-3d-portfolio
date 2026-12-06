import { expect, it } from 'vitest';
import { pages } from '../data/pages';
import { hotspots, panels } from '../scene/interaction/hotspots';
import { libraryBooks } from '../scene/config/libraryBooks';
import { cameraPresets } from '../scene/camera/cameraPresets';
import { translate } from './language';

it('provides English for every current content record and scene label', () => {
  const text = [
    ...pages.flatMap(({ label, title, description, status, detail }) => [
      label,
      title,
      description,
      status,
      detail,
    ]),
    ...Object.values(panels).flatMap(({ title, description, status, detail }) => [
      title,
      description,
      status,
      detail,
    ]),
    ...Object.values(hotspots).map(({ label }) => label),
    ...libraryBooks.flatMap(({ subtitle, description }) => [subtitle, description]),
    ...Object.values(cameraPresets),
  ];
  for (const source of text) {
    expect(translate(source, 'en'), source).not.toMatch(/[\u4e00-\u9fff]/);
    expect(translate(source, 'zh')).toBe(source);
  }
});
