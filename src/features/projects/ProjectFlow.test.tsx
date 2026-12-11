import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, it } from 'vitest';
import { App } from '../../app/App';

function visit(path = '/projects') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

beforeEach(() => localStorage.clear());

it('browses real projects without WebGL without the removed filter controls', () => {
  visit();
  expect(screen.getByRole('heading', { name: 'Project Gallery', level: 1 })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Explore Unime Nail' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Explore My Digital Room' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Explore LOADPLAN Studio' })).toBeVisible();
  expect(screen.queryByText('Project 02')).toBeNull();
  expect(screen.queryByRole('group', { name: 'Project filters' })).not.toBeInTheDocument();
  expect(screen.queryByText('Future project')).not.toBeInTheDocument();
});

it('opens project media, retains the case study and returns through the gallery', async () => {
  visit();
  const user = userEvent.setup();
  await user.click(screen.getByRole('link', { name: 'Explore Unime Nail' }));
  expect(screen.getByRole('heading', { name: 'Unime Nail', level: 1 })).toHaveFocus();
  expect(screen.queryByText('Project website — coming soon')).toBeNull();
  expect(screen.getByRole('button', { name: 'Video' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Website' })).toBeEnabled();
  expect(document.querySelector('video, iframe')).toBeNull();
  await user.click(screen.getByRole('button', { name: 'Show newsletter popup' }));
  expect(screen.getByRole('img', { name: 'Newsletter Popup desktop preview' })).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Features' }));
  expect(screen.getByRole('heading', { name: 'What it does' })).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Switch to Chinese' }));
  expect(screen.getByRole('heading', { name: '具备的功能' })).toBeVisible();
  const related = screen.getByRole('navigation', { name: '相关资源' });
  expect(within(related).getAllByRole('link')).toHaveLength(4);
  screen.getByRole('button', { name: '核心功能' }).focus();
  await user.keyboard('{Escape}');
  expect(screen.getByRole('heading', { name: '项目展示柜', level: 1 })).toHaveFocus();
});

it('preserves a filtered gallery URL when returning from a shared project detail', async () => {
  visit('/projects/unime-nail?status=in-progress&sale=1');
  const back = screen.getByRole('link', { name: 'All projects' });
  expect(back).toHaveAttribute('href', '/projects?status=in-progress&sale=1');
  await userEvent.click(back);
  expect(screen.getByRole('heading', { name: 'Project Gallery' })).toBeVisible();
  expect(screen.queryByRole('group', { name: 'Project filters' })).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Clear filters' })).toBeVisible();
});

it('opens other projects inside the gallery and leaves room for future work', async () => {
  visit();
  const user = userEvent.setup();
  await user.click(screen.getByRole('link', { name: 'Other projects' }));
  expect(screen.getByRole('heading', { name: 'Other projects' })).toBeVisible();
  expect(screen.getByText('More projects will appear here as they are added.')).toBeVisible();
  await user.keyboard('{Escape}');
  expect(screen.getByRole('link', { name: 'Explore LOADPLAN Studio' })).toBeVisible();
});

it('offers the supplied load planning website from its project', async () => {
  visit('/projects/loadplan-studio');
  await userEvent.click(screen.getByRole('button', { name: 'Website' }));
  expect(screen.getByRole('link', { name: /Visit project website/ })).toHaveAttribute(
    'href',
    'https://uniloadplan.unimestudio.com/',
  );
});
