// 系统偏好可实时改变；不支持 matchMedia 的环境使用静态默认值。
import { useSyncExternalStore } from 'react';

function query() {
  return typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
}
function subscribe(callback: () => void) {
  const media = query();
  media?.addEventListener('change', callback);
  return () => media?.removeEventListener('change', callback);
}
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => query()?.matches ?? false,
    () => false,
  );
}
