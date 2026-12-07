import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { RoomPreview } from './RoomPreview';

function setup(loading = false) {
  const onRetry = vi.fn();
  const onContinue = vi.fn();
  render(
    <MemoryRouter>
      <RoomPreview loading={loading} onRetry={onRetry} onContinue={onContinue} />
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
