import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { App } from '../../app/App';

function visit(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}
beforeEach(() => localStorage.clear());
afterEach(() => localStorage.clear());

it('opens a three-section menu with the configured repository before a specific resource', () => {
  visit('/library/sections');
  expect(screen.getByRole('heading', { level: 1, name: 'Section Menu' })).toBeVisible();
  const index = screen.getByRole('navigation', { name: 'Section index' });
  expect(within(index).getAllByRole('link')).toHaveLength(3);
  expect(within(index).getByRole('link', { name: /Papillon Garden/ })).toHaveAttribute(
    'href',
    '/library/papillon-garden',
  );
  expect(screen.getByRole('link', { name: /GitHub repository/ })).toHaveAttribute(
    'href',
    'https://github.com/easonmia/Shopify-Project',
  );
  expect(document.querySelector('canvas')).toBeNull();
});

it('opens a recorded section and reads its need, effects and design notes', async () => {
  visit('/library/sections');
  await userEvent.click(screen.getByRole('link', { name: 'Open Newsletter Popup' }));
  expect(screen.getByRole('heading', { level: 1, name: 'Newsletter Popup' })).toBeVisible();
  expect(screen.getByRole('tab', { name: 'Preview' })).toHaveAttribute('aria-selected', 'true');
  await userEvent.click(screen.getByRole('tab', { name: 'README' }));
  expect(screen.getByRole('tabpanel')).toHaveTextContent('What it solves');
  expect(screen.getByRole('tabpanel')).toHaveTextContent('floating teaser');
  await userEvent.click(screen.getByRole('tab', { name: 'Notes' }));
  expect(screen.getByRole('tabpanel')).toHaveTextContent('Shopify');
  expect(document.title).toBe('Newsletter Popup · Unime Website Studio');
});

it('keeps keyboard tabs and removes code and installation guide from the interface', () => {
  visit('/library/papillon-garden');
  const preview = screen.getByRole('tab', { name: 'Preview' });
  preview.focus();
  fireEvent.keyDown(preview, { key: 'ArrowRight' });
  expect(screen.getByRole('tab', { name: 'README' })).toHaveFocus();
  expect(screen.getByRole('tabpanel')).toHaveTextContent('What it does');
  expect(screen.queryByRole('tab', { name: 'Code' })).toBeNull();
  expect(screen.queryByRole('tab', { name: 'Guide' })).toBeNull();
  expect(screen.queryByRole('button', { name: /Copy code/ })).toBeNull();
  expect(document.querySelector('pre')).toBeNull();
});

it('returns from resource to menu, then closes the menu to the room', async () => {
  visit('/library/papillon-garden');
  await userEvent.click(screen.getByRole('button', { name: 'Back to Section Menu' }));
  expect(screen.getByRole('heading', { level: 1, name: 'Section Menu' })).toHaveFocus();
  fireEvent.keyDown(screen.getByRole('heading', { level: 1, name: 'Section Menu' }), {
    key: 'Escape',
  });
  expect(screen.getByRole('heading', { level: 1, name: 'Unime Website Studio' })).toBeVisible();
});

it('shows real Components separately from the three Sections', async () => {
  visit('/library/components');
  expect(screen.getByRole('heading', { level: 1, name: 'Component Menu' })).toBeVisible();
  const index = screen.getByRole('navigation', { name: 'Component index' });
  expect(within(index).getAllByRole('link')).toHaveLength(1);
  await userEvent.click(within(index).getByRole('link', { name: 'Open Cart Drawer' }));
  expect(screen.getByRole('heading', { level: 1, name: 'Cart Drawer' })).toBeVisible();
});

it('keeps missing media honest and does not invent a carousel preview', () => {
  visit('/library/arc-drag-media-carousel');
  expect(screen.getByText('Preview coming soon')).toBeVisible();
  expect(screen.queryByRole('img')).toBeNull();
});

it('links resources to the full project and its supplied public website', async () => {
  const view = visit('/library/papillon-garden');
  expect(screen.getByRole('link', { name: /Visit project website/ })).toHaveAttribute(
    'href',
    'https://unimenails.com/',
  );
  await userEvent.click(screen.getByRole('link', { name: 'View full project' }));
  expect(screen.getByRole('heading', { level: 1, name: 'Unime Nail' })).toBeVisible();
  expect(document.title).toBe('Unime Nail · Unime Website Studio');
  for (const title of [
    'Papillon Garden',
    'Newsletter Popup',
    'Arc Drag Media Carousel',
    'Cart Drawer',
  ]) {
    expect(screen.getByRole('link', { name: `Open ${title}` })).toBeVisible();
  }
  expect(screen.queryByText('Project website — coming soon')).toBeNull();
  view.unmount();
  for (const legacyPath of ['/projects/unime-nails', '/projects/unimi-now']) {
    const legacyView = visit(legacyPath);
    expect(screen.getByRole('heading', { level: 1, name: 'Unime Nail' })).toBeVisible();
    expect(document.title).toBe('Unime Nail · Unime Website Studio');
    legacyView.unmount();
  }
});

it('keeps the current resource and documentation while switching language', async () => {
  visit('/library/papillon-garden');
  await userEvent.click(screen.getByRole('tab', { name: 'Notes' }));
  await userEvent.click(screen.getByRole('button', { name: 'Switch to Chinese' }));
  expect(screen.getByRole('tab', { name: 'Notes' })).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByRole('tabpanel')).toHaveTextContent('设计取舍');
  expect(screen.getByRole('heading', { level: 1, name: 'Papillon Garden' })).toBeVisible();
});

it('recovers unknown resource routes with a real not-found page', () => {
  visit('/library/missing-resource');
  expect(
    within(screen.getByRole('main')).getByRole('heading', {
      level: 1,
      name: 'This room has not been built yet',
    }),
  ).toBeVisible();
});

it('features only evidence-backed entries and keeps the carousel as a text development record', () => {
  visit('/library');
  const records = screen.getByRole('region', { name: 'Development records' });
  expect(within(records).getByRole('link', { name: /Arc Drag/ })).toHaveAttribute(
    'href',
    '/library/arc-drag-media-carousel',
  );
  expect(within(records).queryByRole('img')).toBeNull();
  expect(screen.getAllByRole('link', { name: /^Open / })).toHaveLength(3);
  expect(screen.queryByText('Page Menu')).toBeNull();
});
it('shows a cart overview first and allows keyboard selection of subsequent product states', async () => {
  visit('/library/cart-drawer');
  expect(screen.getByRole('img', { name: 'Cart overview' })).toHaveAttribute(
    'src',
    '/media/library/optimized/cart-main.jpg',
  );
  const option = screen.getByRole('button', { name: 'Mobile variant selection' });
  option.focus();
  await userEvent.keyboard('{Enter}');
  expect(option).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('img', { name: 'Mobile variant selection' })).toBeVisible();
  await userEvent.click(screen.getByRole('tab', { name: 'README' }));
  expect(screen.getByRole('tabpanel')).toHaveTextContent('component-cart-items.js');
  expect(screen.getByRole('link', { name: /View reviewed source/ })).toHaveAttribute(
    'href',
    expect.stringContaining('/25c7c297a4c3eb7c36a764eed19f60465b941bf3/'),
  );
});
it('labels newsletter teaser as static evidence and preserves documentation when an image fails', async () => {
  visit('/library/newsletter-popup');
  await userEvent.click(screen.getByRole('button', { name: 'Floating teaser' }));
  expect(screen.getByText(/Static local preview/)).toBeVisible();
  fireEvent.error(screen.getByRole('img', { name: 'Floating teaser' }));
  expect(screen.getByText('Image could not load')).toBeVisible();
  await userEvent.click(screen.getByRole('button', { name: 'Desktop popup' }));
  expect(screen.getByRole('img', { name: 'Desktop popup' })).toBeVisible();
});
