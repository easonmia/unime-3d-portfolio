---
name: room-scene-development
description: Design, build, or revise the real Three.js/React Three Fiber room scene, 3D object transforms, camera movement, GLB asset replacements, scene lighting or left/right room layout in My Digital Room. Use for spatial and WebGL work, not ordinary HTML content edits.
---

# Real 3D room workflow

1. Read applicable `AGENTS.md` and the current milestone contract; use `docs/ARCHITECTURE.md`, `docs/ASSET_GUIDE.md` and `docs/REFERENCE.md` if scene details matter.
2. Inspect existing meshes, transforms, camera presets and asset registry; preserve established IDs/hotspot contracts.
3. Prefer geometry placeholders when a model is absent. Never fake an existing `.glb` or pretend that a 2D picture is the 3D implementation.
4. Maintain Y-up, metre-scale world conventions, central office, roofless left hobby bay, large framed back-wall showcase and right terrace **without** gym rack.
5. Place transforms in scene configuration; use scene components to render, not to store business copy or routing.
6. Keep camera transitions controlled, interruptible, resettable and reduced-motion-aware; avoid accidental camera flip or extreme zoom.
7. Preserve HTML/React fallback and readable navigation when WebGL is unsupported or an asset load fails.
8. Check relevant build/runtime behavior and visibly confirm 3D perspective, separate meshes and expected occlusion whenever browser tools are available.
9. Report scene files changed, asset assumptions/fallbacks and actual verification.

**Do not:** redesign the CV, pricing forms, business routes, UI styles or repository infrastructure unless necessary to repair a demonstrated integration issue.
