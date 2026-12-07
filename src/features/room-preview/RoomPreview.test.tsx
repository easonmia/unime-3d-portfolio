import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { RoomPreview } from './RoomPreview';

function setup(loading = false, unavailable = false) {
  const onRetry = vi.fn();
  const onContinue = vi.fn();
  render(
    <MemoryRouter>
      <RoomPreview
        loading={loading}
        unavailable={unavailable}
        onRetry={onRetry}
        onContinue={onContinue}
      />
    </MemoryRouter>,
  );
  return { onRetry, onContinue };
}

describe('room preview independent of WebGL', () => {
  it('keeps destinations available if the preview image fails', () => {
    setup();
    fireEvent.error(screen.getByRole('img'));
    expect(screen.getByText('Welcome to Eason’s Room')).toBeVisible();
    expect(within(screen.getByRole('navigation')).getAllByRole('link')).toHaveLength(3);
    expect(screen.getByRole('button', { name: 'Try 3D' })).toBeVisible();
  });
  it('lets a visitor leave a slow renderer load without waiting for a timeout', async () => {
    const { onContinue, onRetry } = setup(true);
    await userEvent.click(screen.getByRole('button', { name: 'Continue without 3D' }));
    expect(onContinue).toHaveBeenCalledOnce();
    expect(onRetry).not.toHaveBeenCalled();
  });
  it('retries only when explicitly requested', async () => {
    const { onRetry } = setup();
    expect(onRetry).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: 'Try 3D' }));
    expect(onRetry).toHaveBeenCalledOnce();
  });
});

it('explains a failed startup without declaring the device unsupported', () => {
  setup(false, true);
  expect(screen.getByRole('status')).toHaveTextContent(
    'The 3D room couldn’t start in this browser',
  );
  expect(screen.getByRole('status')).toHaveTextContent(
    'You can still explore all projects and content',
  );
});
it('does not describe loading or voluntary lightweight mode as a failure', () => {
  setup(true);
  expect(screen.getByRole('status')).toHaveTextContent('Preparing the 3D room');
  expect(screen.getByRole('status')).not.toHaveTextContent('couldn’t start');
});
it('keeps voluntary lightweight mode neutral', () => {
  setup();
  expect(screen.getByRole('status')).toHaveTextContent('Lightweight view');
  expect(screen.getByRole('status')).not.toHaveTextContent('couldn’t start');
});
