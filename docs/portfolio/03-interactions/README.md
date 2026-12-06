# Hotspots and animated bookshelf

**Status** — Implemented, reviewed 6 December 2026.

Turn scene objects into usable entry points with keyboard and ordinary HTML equivalents.

## Functionality

- Typed allowlisted hotspot actions.
- Approach a shelf, choose a book and open its cover.
- Escape closes reading or returns to the overview.

## Current stage code

- [src/scene/interaction/hotspots.ts](../../../src/scene/interaction/hotspots.ts)
- [src/scene/interaction/pickHotspot.ts](../../../src/scene/interaction/pickHotspot.ts)
- [src/scene/interaction/useRoomInteraction.ts](../../../src/scene/interaction/useRoomInteraction.ts)
- [src/scene/interaction/bookAnimation.ts](../../../src/scene/interaction/bookAnimation.ts)
- [src/scene/objects/ReadingVolume.tsx](../../../src/scene/objects/ReadingVolume.tsx)

## Design and runtime evidence

- [docs/verification/spatial-inspection/01-shelf-focus.png](../../../docs/verification/spatial-inspection/01-shelf-focus.png)
- [docs/verification/spatial-inspection/02-book-open.png](../../../docs/verification/spatial-inspection/02-book-open.png)

## Verification

- [src/scene/interaction/hotspots.test.ts](../../../src/scene/interaction/hotspots.test.ts)
- [src/scene/interaction/bookAnimation.test.ts](../../../src/scene/interaction/bookAnimation.test.ts)
- [src/scene/interaction/spatialInspection.test.tsx](../../../src/scene/interaction/spatialInspection.test.tsx)

## Interview discussion

Explain input equivalence, interruption and how content remains reachable without WebGL.

## Remaining work

Repeat keyboard, touch and reduced-motion journeys on production and physical devices.
