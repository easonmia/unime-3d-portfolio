import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { LanguageProvider } from '../../i18n/LanguageProvider';
import { unimeProject } from '../../data/projects';
import { ProjectMedia } from './ProjectMedia';

it('enables supplied video and website options with explicit playback and a safe outbound link', async () => {
  const { container } = render(
    <LanguageProvider>
      <ProjectMedia
        project={{
          ...unimeProject,
          video: {
            src: '/media/fixture.mp4',
            captions: { src: '/media/fixture.vtt', lang: 'en', label: 'English' },
          },
          websiteUrl: 'https://example.com/preview',
        }}
      />
    </LanguageProvider>,
  );
  const user = userEvent.setup();
  expect(container.querySelector('video')).toBeNull();
  await user.click(screen.getByRole('button', { name: 'Video' }));
  expect(container.querySelector('video')).toHaveAttribute('controls');
  expect(container.querySelector('video')).not.toHaveAttribute('autoplay');
  expect(container.querySelector('track')).toHaveAttribute('src', '/media/fixture.vtt');
  await user.click(screen.getByRole('button', { name: 'Website' }));
  expect(screen.getByRole('link', { name: /Visit project website/ })).toHaveAttribute(
    'href',
    'https://example.com/preview',
  );
  expect(container.querySelector('iframe')).toBeNull();
});
