// 公开 HTML 入口必须与真实物件行为一致，WebGL 不可用也能访问。
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../../app/App';

// JSDOM 尚未实现原生 dialog；这里只补 open 语义，焦点封闭另用真实浏览器验证。
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
});
function visit() {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  );
}

describe('room object HTML equivalents', () => {
  it.each([
    ['Project wall', 'Selected work'],
    ['Resource bookshelf', 'Shopify Library'],
    ['Enquiry screen', 'Request a quote'],
    ['Resume tablet', 'Resume'],
    ['Window environment', 'Time and weather'],
    ['Uni the cat', 'Meet Uni'],
  ])('opens %s without WebGL and closes with restored focus', async (label, title) => {
    visit();
    const user = userEvent.setup();
    await user.click(screen.getByText('Explore room objects'));
    const trigger = screen.getByRole('button', { name: label });
    await user.click(trigger);
    const dialog = screen.getByRole('dialog', { name: title });
    expect(within(dialog).getByRole('heading', { name: title })).toHaveFocus();
    fireEvent(dialog, new Event('cancel', { bubbles: false, cancelable: true }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(trigger).toHaveFocus();
    await user.click(trigger);
    await user.click(screen.getByRole('button', { name: 'Close panel and return to room' }));
    expect(trigger).toHaveFocus();
  });

  it('uses router destinations and removes the transient panel after navigation', async () => {
    visit();
    const user = userEvent.setup();
    await user.click(screen.getByText('Explore room objects'));
    await user.click(screen.getByRole('button', { name: 'Project wall' }));
    await user.click(
      within(screen.getByRole('dialog')).getByRole('link', { name: 'Browse projects' }),
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Project Gallery' })).toBeVisible();
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByRole('heading', { level: 1, name: 'Project Gallery' })).toHaveFocus();
  });

  it('does not offer fake downloads, submissions or weather controls', async () => {
    visit();
    const user = userEvent.setup();
    await user.click(screen.getByText('Explore room objects'));
    await user.click(screen.getByRole('button', { name: 'Window environment' }));
    expect(
      screen.getByRole('button', { name: 'Time and weather controls are not available yet' }),
    ).toBeDisabled();
    expect(screen.queryByRole('slider')).toBeNull();
    expect(document.querySelector('form, a[download]')).toBeNull();
  });
});
