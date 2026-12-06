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

Snapshot `79fdb1d` contains this source together with the other implemented stages. These links describe current code, with historical stage reconstruction pending separate evidence.

## Design and runtime evidence

- [docs/verification/spatial-inspection/01-shelf-focus.png](../../../docs/verification/spatial-inspection/01-shelf-focus.png)
- [docs/verification/spatial-inspection/02-book-open.png](../../../docs/verification/spatial-inspection/02-book-open.png)

Images under `docs/designs` are concepts or earlier iterations. `docs/portfolio/images` contains current runtime captures. Historical verification captures retain their earlier UI and names.

## Verification

- [src/scene/interaction/hotspots.test.ts](../../../src/scene/interaction/hotspots.test.ts)
- [src/scene/interaction/bookAnimation.test.ts](../../../src/scene/interaction/bookAnimation.test.ts)
- [src/scene/interaction/spatialInspection.test.tsx](../../../src/scene/interaction/spatialInspection.test.tsx)

Implemented modules are covered by the repository checks documented in the root README. Automated tests and real-browser checks provide different evidence.

## Interview discussion

Explain input equivalence, interruption and how content remains reachable without WebGL.

## Remaining work

Repeat keyboard, touch and reduced-motion journeys on production and physical devices.
