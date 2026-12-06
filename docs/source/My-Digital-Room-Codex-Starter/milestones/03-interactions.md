# Milestone 03 — 3D hotspots and UI synchronization

## Scope
- Typed hotspot registry using stable object IDs from `docs/INTERACTIONS.md`.
- Safe action dispatcher; no eval/executable data.
- Hover/focus cue, pointer/touch activation, accessible HTML alternative for each important feature.
- Cancellable focus-camera transitions, reset view, clear active selection and panel close behavior.
- Create reusable HTML panel/drawer/dialog shell with focus management and Escape close as appropriate.
- Keep router authoritative for route-bound content.

## Verification
At least six distinct hotspots map correctly; test project wall, bookshelf, left screen, resume tablet, environment window and Uni. Rapid retarget does not stack broken camera animations. Keyboard accessible navigation can trigger equivalent destinations.

## Out of scope
Detailed content and pricing backend.
