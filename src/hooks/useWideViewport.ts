import { useSyncExternalStore } from 'react';

function media() {
  return typeof window.matchMedia === 'function' ? window.matchMedia('(min-width: 1000px)') : null;
}
function subscribe(callback: () => void) {
  const query = media();
  query?.addEventListener('change', callback);
  return () => query?.removeEventListener('change', callback);
}
export function useWideViewport() {
  return useSyncExternalStore(
    subscribe,
    () => media()?.matches ?? false,
    () => false,
  );
}
