# Foundation and routing

**Status** — Implemented, reviewed 6 December 2026.

Create a readable application with direct routes and shared navigation.

## Functionality

- React Router owns shareable content state.
- Route changes update the document title and focus.
- Unknown addresses have a recovery route.

## Current stage code

- [src/app/App.tsx](../../../src/app/App.tsx)
- [src/app/RouteEffects.tsx](../../../src/app/RouteEffects.tsx)
- [src/components/navigation/Header.tsx](../../../src/components/navigation/Header.tsx)

## Design and runtime evidence

- [docs/verification/foundation-desktop.png](../../../docs/verification/foundation-desktop.png)
- [docs/verification/foundation-mobile.png](../../../docs/verification/foundation-mobile.png)

## Verification

- [src/app/App.test.tsx](../../../src/app/App.test.tsx)

## Interview discussion

Explain why route state and temporary camera state have separate responsibilities.

## Remaining work

Review production SPA rewrites and execute direct-refresh checks on the selected host.
