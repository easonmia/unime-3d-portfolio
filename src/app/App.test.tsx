// 捕获用户可见的回归：路由遗漏、假下载、菜单无法关闭与导航丢失焦点。
import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { App } from './App';

function visit(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe('accessible foundation routes', () => {
  it.each([
    ['/projects', 'Project Gallery'],
    ['/projects/', 'Project Gallery'],
    ['/PROJECTS', 'Project Gallery'],
    ['/library', 'Shopify Library'],
    ['/resume', 'Resume'],
    ['/about', 'About this space'],
    ['/contact', 'Let’s talk'],
  ])('opens %s directly with readable content and a page title', async (path, heading) => {
    visit(path);
    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeVisible();
    await waitFor(() => expect(document.title).toBe(`${heading} · Unime Website Studio`));
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();
  });

  it('keeps a labeled room preview and direct routes when WebGL is unavailable', () => {
    visit();
    expect(screen.getByRole('heading', { name: 'Explore the room' })).toBeVisible();
    expect(
      screen.getByRole('img', { name: 'Room preview: workspace, project wall, bookshelf and gym' }),
    ).toBeVisible();
    const preview = screen.getByRole('navigation', { name: 'Room preview destinations' });
    expect(within(preview).getByRole('link', { name: /Library/ })).toHaveAttribute(
      'href',
      '/library',
    );
    expect(within(preview).getByRole('link', { name: /Projects/ })).toHaveAttribute(
      'href',
      '/projects',
    );
    expect(screen.queryByText('概念参考 · 静态图片')).not.toBeInTheDocument();
    const quickLinks = screen.getByRole('navigation', { name: 'Quick links' });
    expect(within(quickLinks).getByRole('link', { name: 'Projects' })).toHaveAttribute(
      'href',
      '/projects',
    );
    expect(document.querySelector('canvas')).not.toBeInTheDocument();
  });

  it('offers a home route when a requested page does not exist', async () => {
    visit('/not-a-real-page');
    expect(screen.getByRole('heading', { name: 'This room has not been built yet' })).toBeVisible();
    await userEvent.click(screen.getByRole('link', { name: 'Back to home' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Unime Website Studio' })).toBeVisible();
  });

  it('does not offer a fake CV download', () => {
    visit('/resume');
    expect(screen.getByText('Resume file not available yet')).toBeVisible();
    expect(document.querySelector('a[download], a[href$=".pdf"]')).toBeNull();
  });

  it('opens the two contact paths and prepares a quote brief locally', async () => {
    const user = userEvent.setup();
    visit('/contact');
    expect(screen.getByRole('heading', { name: 'Hire me' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'View CV' })).toHaveAttribute('href', '/resume');
    expect(screen.getByRole('link', { name: 'View projects' })).toHaveAttribute(
      'href',
      '/projects',
    );
    expect(screen.queryByRole('link', { name: 'LinkedIn' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Request a quote' }));
    expect(screen.getByRole('heading', { name: 'Request a quote' })).toHaveFocus();
    await user.selectOptions(screen.getByLabelText('Project type'), 'shopify');
    await user.type(screen.getByLabelText('What do you need?'), 'A custom collection section.');
    await user.type(screen.getByLabelText('Ideal timing (optional)'), 'Next month');
    await user.click(screen.getByRole('button', { name: 'Prepare brief' }));
    expect(screen.getByLabelText<HTMLTextAreaElement>('Project brief').value).toContain(
      'A custom collection section.',
    );
    expect(screen.getByRole('status')).toHaveTextContent('Draft ready');
    expect(screen.queryByRole('button', { name: /Send|Submit/ })).not.toBeInTheDocument();
  });
});

describe('navigation and focus', () => {
  it('closes the menu on browser history navigation, including a return to an earlier entry', async () => {
    function HistoryControls() {
      const navigate = useNavigate();
      return (
        <>
          <button onClick={() => navigate(-1)}>浏览器后退</button>
          <button onClick={() => navigate(1)}>浏览器前进</button>
        </>
      );
    }
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/', '/projects']}>
        <App />
        <HistoryControls />
      </MemoryRouter>,
    );
    await user.click(screen.getByRole('button', { name: 'Open navigation' }));
    await user.click(screen.getByRole('button', { name: '浏览器后退' }));
    expect(screen.getByRole('button', { name: 'Open navigation' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    await user.click(screen.getByRole('button', { name: '浏览器前进' }));
    expect(screen.getByRole('button', { name: 'Open navigation' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('closes the menu after selecting a route and focuses the new page', async () => {
    const user = userEvent.setup();
    visit();
    const toggle = screen.getByRole('button', { name: 'Open navigation' });
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const nav = screen.getByRole('navigation', { name: 'Main navigation' });
    await user.click(within(nav).getByRole('link', { name: /Projects/ }));
    expect(screen.getByRole('button', { name: 'Open navigation' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Project Gallery' })).toHaveFocus();
    const currentNav = screen.getByRole('navigation', { name: 'Main navigation' });
    expect(within(currentNav).getByRole('link', { name: /Projects/ })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('collapses just the room destinations and can reopen them', async () => {
    const user = userEvent.setup();
    visit();
    const rail = screen.getByRole('group', { name: 'Room destinations' });
    const toggle = screen.getByRole('button', { name: 'Collapse room toolbar' });
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(rail).toHaveAttribute('inert');
    expect(screen.getByRole('navigation', { name: 'Quick links' })).toBeVisible();

    await user.click(screen.getByRole('button', { name: 'Expand room toolbar' }));
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(rail).not.toHaveAttribute('inert');
  });

  it('closes the expanded menu with Escape and restores the toggle focus', async () => {
    const user = userEvent.setup();
    visit();
    const toggle = screen.getByRole('button', { name: 'Open navigation' });
    await user.click(toggle);
    await user.tab();
    await user.keyboard('{Escape}');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveFocus();
  });
});
