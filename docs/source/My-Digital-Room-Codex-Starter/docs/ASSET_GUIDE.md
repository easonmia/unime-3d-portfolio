# 3D asset production & integration

## Authority
The image `docs/references/room-panorama.png` is an **illustrative concept**. It does not encode true furniture dimensions, reliable unseen surfaces, unique meshes, rigging or editable 3D source. Never claim to have extracted actual GLB assets from it.

## Scene convention
- Coordinate system: Y-up, 1 world unit = 1 metre.
- Office near origin; negative X to roofless left gym; positive X to right patio; negative Z to rear wall.
- Keep roof/ceiling over central office only; **no roof over far-left gym**.
- No right outdoor gym rack; terrace is greenery/sky only.
- Room-wide positions in config; GLB model-specific offsets handled in a wrapper (not global scattered fudge factors).

## Core intended assets
| Asset ID / output | Needed now? | Future art requirements |
|---|---|---|
| `room-shell` | Procedural geometry | Modular office shell, left open-air bay, right glazing |
| `project-wall` | Simple framed geometry | Main large lit border with separate dynamic cards |
| `bookshelf` | Box geometry | Wooden shelf, book and decor placements, separately clickable targets |
| `desk` | Basic geometry | Desk, monitor frames, keyboard, chair, lighting details |
| `screen-pricing`, `screen-welcome`, `screen-developer` | Separate meshes | Hitboxes and readable HTML UI overlays; avoid baked UI text |
| `tablet-resume` | Simple slab | Own collider and CV HTML destination |
| `gym-rack`, `basketball`, `volleyball` | Primitives | Separate object/physics-free placement; no car |
| `uni-cat` and `cat-bed` | Simple placeholders | Need real reference photos, textured cat; optional future rigging |
| `window-environment` | Simple glass frame / background | Time/light/weather palettes via environment controller |
| vegetation, rug, decor | Reusable primitives/images | Can remain non-interactive unless feature requires it |

## GLB acceptance conditions
- Prefer glTF 2.0 `.glb` (binary), optimized reasonably for browser and mobile.
- Correct units, origin, orientation and no accidental giant hidden scale.
- Named meshes for clickable parts (`screen_pricing`, `tablet_resume`, etc.).
- Material/texture usage documented and compressed where compatible with project tooling.
- Keep source models outside public production asset paths if needed; commit licenses/attribution for third-party assets.
- Unavailable asset: use an intentional placeholder and record its status; don't invent model file contents.

## Reference requests for a later 3D art pass
- Room approximate width/depth/height plus furniture dimensions (if available).
- Desk, shelf, rack photos from front/side/45-degree angles.
- Uni actual front/side/lying photos to match face and coat.
- Favorite mood/lighting visual references and real project cover art.

## Performance and quality workflow
- First establish click geometry and camera; then add GLB detail.
- Profile draw calls, texture budget and device behavior; decide a concrete budget after benchmarking.
- Avoid needlessly high-poly books, leaves and small props; reuse materials/meshes when feasible.
- Respect reduced-motion and provide WebGL-free access to core information.
