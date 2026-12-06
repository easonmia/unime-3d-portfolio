# My Digital Room — Codex repository guidance

This repository is for an accessible, maintainable **real 3D** portfolio: React + TypeScript + React Three Fiber + separate HTML UI. The reference image is **not** a substitute for 3D. See `GOALS.md` and `PLANS.md` for scope; read only docs relevant to the active task.

## Core boundaries
- Preserve user changes. Inspect relevant files and git status before edits; do not overwrite unrelated work.
- If a request is **planning-only**, change planning/skill/docs files only. Do not scaffold the app, install packages or modify production code without a separate implementation request.
- Work on **one milestone at a time** (`milestones/`), and state the files changed, validations run, and any open issues.
- React/TSX structures UI; SCSS Modules style components; design tokens are centralized. Never create a giant all-in-one component/file.
- 3D scene owns geometry, camera, lighting and selectable meshes. HTML/React owns readable content, forms, menus, CV and case studies. Do not bake business copy into meshes.
- Use typed, allowlisted actions for hotspots. No dynamic evaluation or code from content data.
- Routes are the source of truth for shareable content. Global scene state must not duplicate active route state.
- World coordinates: Y-up, 1 unit = 1 meter (unless documented), center office near origin, left gym negative X, right window positive X, back wall negative Z.
- Unknown real assets: use replaceable geometry placeholders, **do not invent `.glb` files**. Unknown personal/career content: use clearly labeled placeholders, not fabricated claims.
- No outdoor gym rack on the right. Left gym is roofless and has a power rack, basketball and volleyball. No car.

## Engineering quality
- TypeScript strict; avoid `any` and unsafe assertions without reasons.
- Centralize reusable colors/spacing/fonts/motion in tokens; use semantic CSS variables and scoped SCSS Modules.
- Prioritize keyboard/touch access, reduced motion, visible focus, readable HTML fallback and mobile navigation.
- No secrets in Vite public env variables or client code. No untrusted HTML injection. Pricing/contact form **must not claim success** without a functioning validated backend.
- Keep changes small, check package compatibility and avoid unnecessary dependencies.
- Run tests appropriate to the edit when tooling exists: typecheck, lint, relevant unit tests, build, and essential browser flows. If tooling cannot run, report exact reason; never claim tests passed unexecuted.
- Comment non-obvious transformations, scene math, security-sensitive decisions and public interfaces, not every trivial line.

## Read the right document when needed
- Scene, models or camera: `docs/ARCHITECTURE.md`, `docs/ASSET_GUIDE.md`, and `room-scene-development` skill.
- Hotspots, clickable screens or panels: `docs/INTERACTIONS.md` and `hotspot-ui-integration` skill.
- Shared styles or responsive polish: `docs/DESIGN_SYSTEM.md` and `design-token-maintenance` skill.
- Security-sensitive changes: `docs/SECURITY.md`.
- Code validation/review: `code-change-verification` skill.
- Milestone work: read only its matching `milestones/*.md` plus relevant supporting docs.

## Expected handoff for every non-trivial implementation
1. Scope completed and what remains intentionally out of scope.
2. Files created or modified and the reason.
3. Commands/tests actually run and outcomes.
4. Any unresolved risk, missing asset or decision.
