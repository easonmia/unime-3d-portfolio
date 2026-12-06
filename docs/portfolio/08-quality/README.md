# Testing, reliability and performance

**Status** — local checks implemented, remote CI and production audit pending.

The repository uses strict TypeScript, ESLint, Vitest, Testing Library, jsdom and real Three.js geometry/ray tests. Root commands are `npm run typecheck`, `npm run lint`, `npm test` and `npm run build`.

## Source and evidence

- [Route and contact tests](../../../src/app/App.test.tsx)
- [Project journeys](../../../src/features/projects/ProjectFlow.test.tsx)
- [Gallery spacing and resting/hover sizes](../../../src/scene/config/galleryFrames.test.ts)
- [Camera retargeting](../../../src/scene/camera/cameraCommands.test.ts)
- [Geometry and occlusion](../../../src/scene/model.test.ts)
- [Error boundary tests](../../../src/scene/SceneBoundary.test.tsx)
- [Fallback detection](../../../src/scene/support.ts)
- [Resource cleanup](../../../src/scene/model/kit.ts)
- [Current screenshots](../ASSETS.md)
- [Reproduced gallery pointer defect](../CASE_STUDY.md)

The saved baseline passed 102 tests across 18 files. Manual browser checks captured desktop/mobile presentation and confirmed project hover/reset and lower-to-upper pointer entry. Automated tests do not execute a full real-browser WebGL session.

## Remaining work

Set up remote CI and verify its real run, add production smoke tests, inspect keyboard/screen-reader journeys, and measure a cold page load and warm interaction on physical desktop/mobile devices. Record viewport/device, cache state, bundle transfer, frame timing and measurement method with any performance claim. The large WebGL chunk is an existing build warning.

## Interview discussion

Explain why geometry tests, jsdom interaction tests, WebGL browser checks and physical-device checks catch different failures. Walk through the pointer event ownership defect and its before/after reproduction.
