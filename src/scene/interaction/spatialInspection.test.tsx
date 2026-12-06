import { act, renderHook } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { useRoomInteraction } from './useRoomInteraction';
import type { CameraPresetId } from '../camera/cameraPresets';

describe('spatial inspection before content', () => {
  it('approaches the bookshelf without opening a modal, then opens a specific book', () => {
    const cameras: CameraPresetId[] = [];
    const { result } = renderHook(() => useRoomInteraction((id) => cameras.push(id), true), {
      wrapper: MemoryRouter,
    });
    act(() => result.current.activate('bookshelf'));
    expect(result.current.panel).toBeNull();
    expect(result.current.inspected).toBe('bookshelf');
    expect(cameras.at(-1)).toBe('bookshelf');
    act(() => result.current.activate('library-book-components'));
    expect(result.current.book).toBe('components');
    expect(result.current.panel).toBeNull();
    act(() => result.current.returnToShelf());
    expect(result.current.book).toBeNull();
    expect(result.current.inspected).toBe('bookshelf');
    act(() => result.current.exitInspection());
    expect(result.current.inspected).toBeNull();
    expect(cameras.at(-1)).toBe('overview');
  });

  it('replaces the active object and clears the opened book on retarget', () => {
    const { result } = renderHook(() => useRoomInteraction(() => {}, true), {
      wrapper: MemoryRouter,
    });
    act(() => result.current.activate('library-book-docs'));
    expect(result.current.book).toBe('docs');
    act(() => result.current.activate('project-wall'));
    expect(result.current.inspected).toBe('project-wall');
    expect(result.current.book).toBeNull();
    expect(result.current.panel).toBeNull();
  });
});
