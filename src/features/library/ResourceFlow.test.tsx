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

it('links to full project information and renders the absent website as text only', async () => {
  const view = visit('/library/papillon-garden');
  expect(screen.getByText('Project website — coming soon')).toBeVisible();
  expect(screen.queryByRole('link', { name: /Project website/ })).toBeNull();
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
  expect(screen.getByText('Project website — coming soon')).toBeVisible();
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
