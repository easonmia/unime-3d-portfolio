# Ready-to-paste Codex task prompts

## Recommended first prompt (Milestone 01 ONLY)

> Read the repository-root `AGENTS.md`, `GOALS.md`, `PLANS.md` and `milestones/01-foundation.md`. Review the current Git state and existing files before modifications. Implement **only Milestone 01 — Foundation**, preserving any existing code and naming decisions. Use the concept image only as future design reference. Establish the real-3D-ready modular app shell, React + strict TypeScript + Vite, semantic SCSS tokens, router, reusable accessible UI shell, and quality scripts as defined in the milestone. Do not attempt the 3D scene, final GLB models, pricing backend, weather API or complete portfolio yet. Run available typecheck/lint/build/tests and report actual outcomes, changed files and next steps. If repository already contains code, adapt instead of replacing it.

## Milestone 02

> Read `AGENTS.md`, `PLANS.md`, `milestones/02-scene.md`, `docs/ARCHITECTURE.md`, `docs/ASSET_GUIDE.md`, and the `room-scene-development` skill. Implement only the real 3D scene foundation using replaceable geometry placeholders, transforms, lighting and camera presets. Preserve existing UI. Validate real perspective and individual objects; report actual test results and missing assets.

## Milestone 03

> Read `AGENTS.md`, `PLANS.md`, `milestones/03-interactions.md`, `docs/INTERACTIONS.md`, and the `hotspot-ui-integration` skill. Implement only typed hotspot interactions, focus/return camera controls and accessible UI destinations. Keep business components separate from 3D meshes. Test targeted flows and document incomplete interactions.

## Milestone 04

> Read `AGENTS.md`, `milestones/04-ui-features.md`, `docs/INTERACTIONS.md` and `docs/DESIGN_SYSTEM.md`. Build accessible and individually modular HTML content interfaces with sample data clearly labeled. Do not implement real quote submission or fabricate personal CV achievements. Validate direct URLs, focus management and navigation.

## Milestone 05

> Read `AGENTS.md`, `milestones/05-environment.md`, `docs/ARCHITECTURE.md` and `docs/DESIGN_SYSTEM.md`. Add centralized time/weather presets with actual scene color/light behavior, manual override and automatic local-time mode. This is a visual simulation, not a live weather API. Validate preset transitions and state logic.

## Milestone 06

> Read `AGENTS.md`, `milestones/06-verification.md`, and the `code-change-verification` skill. Review the Phase 1 implementation. Execute relevant checks and browser tests available in the environment, fix scoped issues and create a factual handoff. Do not claim verification for tests not run.

## Useful targeted prompts after Phase 1

**Add a new project:**
> Add one new project to the project data registry and make it appear on the showcase and project index using existing components. Do not touch the room GLB. Include tests as appropriate.

**Add a new interactive object:**
> Use the hotspot interaction skill. Add a typed interactive object for [object] that opens [panel/route], configures camera focus in presets, and exposes an accessible HTML alternative. Avoid touching unrelated hotspots.

**Change global theme:**
> Use the design token maintenance skill. Change [token] in the semantic color tokens and verify both [component A] and [component B] use the shared variable. Do not scatter literal color values.
