---
name: hotspot-ui-integration
description: Add, change, debug, or review interactive 3D hotspots and their accessible React panel/route destinations for the room's showcase, Shopify bookshelf, desk screens, resume tablet, environment window, gym props, or Uni cat. Use when wiring scene clicks to UI behavior.
---

# Scene hotspot → HTML UI workflow

1. Inspect `AGENTS.md`, `docs/INTERACTIONS.md`, the target scene mesh and existing dispatch/routing code.
2. Confirm a stable object ID and intended action, HTML route or panel; reuse existing features and case-sensitive IDs.
3. Register action data through a typed discriminated union; dispatch only from a fixed allowlist. Do not store executable functions or external URLs without validation in untrusted content.
4. Keep raycast hit area sufficiently usable without invisibly capturing unrelated objects.
5. Add hover and keyboard focus states, but **never** hide essential information behind hover alone. Provide equivalent HTML navigation/touch behavior.
6. Synchronize route-owned content with React Router. Scene selection remains transient and must not conflict with the URL.
7. Camera focus should be cancellable; closing modal restores sensible focus and camera state.
8. Test activation, Escape/back, repeat clicks, rapid retarget, screen reader label and small-screen fallback to the degree tools allow.
9. Update registry, documentation and relevant tests; report actual results.

**Do not:** fabricate client projects/CV, wire unapproved backend submissions, or modify the 3D model unrelated to the requested hotspot.
