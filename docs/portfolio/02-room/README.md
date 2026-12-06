# Procedural 3D room and camera

**Status** — Implemented, reviewed 6 December 2026.

Build a room from independent meshes with predictable metre-scale placement and camera controls.

## Functionality

- Separate office, left gym, bookshelf, terrace, skyline and cat geometry.
- Camera requests can retarget an ongoing movement.
- Resource disposal covers geometry, materials and generated texture maps.

## Current stage code

- [src/scene/RoomCanvas.tsx](../../../src/scene/RoomCanvas.tsx)
- [src/scene/RoomScene.tsx](../../../src/scene/RoomScene.tsx)
- [src/scene/model/createRoomModel.ts](../../../src/scene/model/createRoomModel.ts)
- [src/scene/model/kit.ts](../../../src/scene/model/kit.ts)
- [src/scene/camera/cameraCommands.ts](../../../src/scene/camera/cameraCommands.ts)
- [src/scene/camera/cameraPresets.ts](../../../src/scene/camera/cameraPresets.ts)

Snapshot `79fdb1d` contains this source together with the other implemented stages. These links describe current code, with historical stage reconstruction pending separate evidence.

## Design and runtime evidence

- [docs/portfolio/images/room-desktop.jpg](../../../docs/portfolio/images/room-desktop.jpg)
- [docs/designs/desk-bookshelf-gap-v3/desk-bookshelf-clear-gap.png](../../../docs/designs/desk-bookshelf-gap-v3/desk-bookshelf-clear-gap.png)

Images under `docs/designs` are concepts or earlier iterations. `docs/portfolio/images` contains current runtime captures. Historical verification captures retain their earlier UI and names.

## Verification

- [src/scene/model.test.ts](../../../src/scene/model.test.ts)
- [src/scene/camera/cameraCommands.test.ts](../../../src/scene/camera/cameraCommands.test.ts)
- [src/scene/camera/cameraPresets.test.ts](../../../src/scene/camera/cameraPresets.test.ts)

Implemented modules are covered by the repository checks documented in the root README. Automated tests and real-browser checks provide different evidence.

## Interview discussion

Explain transforms, camera fitting, demand rendering and asset cleanup.

## Remaining work

Refine models and profile real target devices. Uni currently uses a geometric cat placeholder.
