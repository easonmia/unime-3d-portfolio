// 验证真实渲染异常被局部替代，不把整个网站变为空白。
import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { SceneBoundary } from './SceneBoundary';

it('keeps the fallback and surrounding navigation after a scene render error', () => {
  function FailedScene(): never {
    throw new Error('controlled renderer failure');
  }
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  try {
    render(
      <>
        <a href="/projects">作品入口</a>
        <SceneBoundary fallback={<p>三维暂不可用</p>}>
          <FailedScene />
        </SceneBoundary>
      </>,
    );
    expect(screen.getByText('三维暂不可用')).toBeVisible();
    expect(screen.getByRole('link', { name: '作品入口' })).toHaveAttribute('href', '/projects');
  } finally {
    log.mockRestore();
  }
});
