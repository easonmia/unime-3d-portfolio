import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeAll, beforeEach, expect, it, vi } from 'vitest';
import { App } from './App';

function visit(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}
beforeEach(() => localStorage.clear());
afterEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
});

it('starts in English and exposes a language switch outside the mobile navigation', async () => {
  visit('/library');
  expect(screen.getByRole('heading', { level: 1, name: 'Shopify Library' })).toBeVisible();
  expect(screen.getByRole('button', { name: 'Switch to Chinese' })).toBeVisible();
  expect(document.documentElement.lang).toBe('en');
  await waitFor(() => expect(document.title).toBe('Shopify Library · Unime Website Studio'));
});

it('switches content and metadata, preserves the route and remembers the explicit choice', async () => {
  const view = visit('/library');
  await userEvent.click(screen.getByRole('button', { name: 'Switch to Chinese' }));
  expect(screen.getByRole('heading', { level: 1, name: 'Shopify 资源库' })).toBeVisible();
  expect(document.documentElement.lang).toBe('zh-CN');
  expect(document.title).toBe('Shopify 资源库 · Unime Website Studio');
  view.unmount();
  visit('/resume');
  expect(screen.getByRole('heading', { level: 1, name: '我的简历' })).toBeVisible();
  await userEvent.click(screen.getByRole('button', { name: 'Switch to English' }));
  expect(screen.getByRole('heading', { level: 1, name: 'Resume' })).toBeVisible();
  expect(document.documentElement.lang).toBe('en');
});

it('keeps an active fallback panel open when the language changes', async () => {
  visit();
  await userEvent.click(screen.getByText('Explore room objects'));
  await userEvent.click(screen.getByRole('button', { name: 'Project wall' }));
  await userEvent.click(screen.getByRole('button', { name: 'Switch to Chinese' }));
  const dialog = screen.getByRole('dialog', { name: '作品档案' });
  expect(within(dialog).getByText('已收录 Unime Nail 项目')).toBeVisible();
  fireEvent(dialog, new Event('cancel', { cancelable: true }));
  expect(screen.queryByRole('dialog')).toBeNull();
});

it('works when browser preference storage is blocked', async () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new Error('blocked');
  });
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('blocked');
  });
  visit('/contact');
  expect(screen.getByRole('heading', { level: 1, name: 'Let’s talk' })).toBeVisible();
  await userEvent.click(screen.getByRole('button', { name: 'Switch to Chinese' }));
  expect(screen.getByRole('heading', { level: 1, name: '聊聊你的想法' })).toBeVisible();
});

it('ignores unknown saved languages and keeps English as the default', () => {
  localStorage.setItem('my-digital-room.language', 'invalid');
  visit('/projects');
  expect(screen.getByRole('heading', { level: 1, name: 'Project Gallery' })).toBeVisible();
  expect(document.documentElement.lang).toBe('en');
});
