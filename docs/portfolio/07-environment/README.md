# Time, weather and Uni animation

**Status** — Planned, reviewed 6 December 2026.

Create continuous ambience while preserving the same exterior geometry and room layout.

## Functionality

- Current runtime has fixed lighting and a geometric cat.
- Weather design images are concept targets.
- The window panel currently explains that controls are pending.

## Current stage code

- [src/scene/lighting/SceneLighting.tsx](../../../src/scene/lighting/SceneLighting.tsx)
- [src/scene/config/lightingConfig.ts](../../../src/scene/config/lightingConfig.ts)
- [src/scene/objects/AucklandSkyline.ts](../../../src/scene/objects/AucklandSkyline.ts)
- [src/scene/objects/UniCat.ts](../../../src/scene/objects/UniCat.ts)

Snapshot `79fdb1d` contains this source together with the other implemented stages. These links describe current code, with historical stage reconstruction pending separate evidence.

## Design and runtime evidence

- [docs/designs/weather-auckland-v2/01-morning-clear.png](../../../docs/designs/weather-auckland-v2/01-morning-clear.png)
- [docs/designs/weather-auckland-v2/04-night-gaming.png](../../../docs/designs/weather-auckland-v2/04-night-gaming.png)

Images under `docs/designs` are concepts or earlier iterations. `docs/portfolio/images` contains current runtime captures. Historical verification captures retain their earlier UI and names.

## Verification

No time/weather/rigged-cat implementation tests currently exist.

Implemented modules are covered by the repository checks documented in the root README. Automated tests and real-browser checks provide different evidence.

## Interview discussion

Describe a proposed continuous time mapping, auto/manual precedence and interruptible interpolation.

## Remaining work

Implement milestone 05, then test daylight wrap, weather independence, fast scrubbing and fixed landmarks. Build Uni likeness and animation from supplied references.
