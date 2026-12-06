# Spatial object inspection implementation plan

> Execute inline with superpowers:executing-plans. User explicitly replaces immediate-modal interaction with spatial inspection.

Goal: unrestricted horizontal 360-degree orbit, closer zoom/pan, object-specific camera framing, and genuine selectable/animated shelf books before content navigation.
Spec: user screenshots and correction, milestones/03-interactions.md; this is a revision of milestone03, not weather/content production.

Constraints: preserve room layout, stable outdoor geometry, typed actions and HTML fallback. No invented real library resources or projects. Existing unborn branch has no BASE for worktree/commit scripts; stay on codex/foundation, no commit/push/deploy. Keep existing camera interruption fixes.

1. RED: spatial interaction hook enters inspection without panel; book IDs select only in shelf inspection; reset clears selection; animation moves actual book/cover meshes and retargets current values.
2. GREEN: scene inspection state, camera poses/bounds/input configuration and four typed category book objects. Full orbit, right-drag pan and two-finger zoom/pan; finite zoom and polar limits avoid floor flipping.
3. GREEN: actual mesh pull/open animation, hover cue, restrained HTML title/read controls, no immediate WebGL modal. Normal HTML mode retains accessible panel behavior.
4. Verify tests, lint, format/build, actual browser object activation, book animation, Escape/reset, 360 rotation, mobile fallback; save current screenshots, fresh final reviewer, handoff.

Review focus: rapid retarget/resize; open-book restoration; keyboard escape levels and preset reset; category names are placeholders not real resources; book cover picking/occlusion; HTML mode fallback.

## Execution ledger
- All four tasks complete inline; no Git commits or deployment.
- RED: spatial hook 2 failures (old immediate panel and missing book IDs), book geometry 1 failure (missing actual category volumes). Then pass with spatial state and meshes. Animation test initially could not resolve the new adapter, then passed after implementation.
- Independent reviewer found no blocking issues; inspected book cover/pick/reset semantics. Follow-up also reviewed 360 normalization against installed camera-controls source.
- Additional real-control RED: after four full turns, approach unwound 24.67 radians. Set new look-at target then normalize full turns; regression and existing rapid retarget tests now pass without displayed-position jump.
- Final suite: 11 test files, 67 tests pass; lint/build pass. Formatter and final format check run before handoff. See SPATIAL_INSPECTION_HANDOFF for browser evidence and limits.
