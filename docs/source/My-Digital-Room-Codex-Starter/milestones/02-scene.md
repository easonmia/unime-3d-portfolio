# Milestone 02 — Real 3D room scaffold

## Scope
- Add React Three Fiber / Three.js / Drei using compatible stable versions.
- Scene has real geometry for office shell, framed wall, desk, bookshelf, roofless left gym, right glazed window/terrace, cat bed and Uni placeholder.
- Follow reference spatial intent and axis convention (`docs/ASSET_GUIDE.md`).
- Centralize transforms and optional asset paths with fallbacks; never create fake GLBs.
- Basic scene lighting and camera preset system (overview, focus, reset, inspect limits); implement collision avoidance where practical.
- WebGL errors trigger accessible HTML navigation fallback.

## Out of scope
Detailed GLB production, all hotspot behaviors, photoreal post-processing, full weather.

## Verification
Change camera angle and confirm depth/occlusion; report which objects are true meshes. Missing asset renders geometry placeholder without crashing. Left gym open sky, right terrace no rack. Camera reset and reduced motion behave sensibly.
