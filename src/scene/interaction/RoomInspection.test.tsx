import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { useRoomInteraction } from './useRoomInteraction';
import { RoomInspection } from './RoomInspection';

it('opens the section menu from the category book instead of jumping to Papillon', () => {
  render(
    <MemoryRouter>
      <RoomInspection
        id="bookshelf"
        book="sections"
        onActivate={() => {}}
        onExit={() => {}}
        onReturn={() => {}}
      />
    </MemoryRouter>,
  );
  expect(screen.getByRole('link', { name: 'Open Section Menu' })).toHaveAttribute(
    'href',
    '/library/sections',
  );
  expect(screen.queryByRole('link', { name: 'Open Papillon Garden' })).toBeNull();
});

it('keeps shelf interaction in the scene and offers book selection before route content', async () => {
  function Inspection() {
    const state = useRoomInteraction(() => {}, true);
    return (
      <>
        <button onClick={() => state.activate('bookshelf')}>靠近书架</button>
        {state.inspected && (
          <RoomInspection
            id={state.inspected}
            book={state.book}
            onActivate={state.activate}
            onExit={state.exitInspection}
            onReturn={state.returnToShelf}
          />
        )}
      </>
    );
  }
  render(
    <MemoryRouter>
      <Inspection />
    </MemoryRouter>,
  );
  const user = userEvent.setup();
  await user.click(screen.getByRole('button', { name: '靠近书架' }));
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(screen.getByRole('heading', { name: 'Shopify Library' })).toBeVisible();
  await user.click(
    within(screen.getByRole('group', { name: 'Choose a resource book' })).getByRole('button', {
      name: /Docs/,
    }),
  );
  expect(screen.getByRole('heading', { name: 'Docs · Documentation and notes' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Browse the library' })).toHaveAttribute(
    'href',
    '/library',
  );
  await user.click(screen.getByRole('button', { name: 'Close book and return to shelf' }));
  expect(screen.getByRole('heading', { name: 'Choose a book from the shelf' })).toBeVisible();
  await user.click(screen.getByRole('button', { name: /Back to overview/ }));
  expect(screen.queryByRole('region', { name: 'Exploring: Shopify Library' })).toBeNull();
});
