# Development plan — My Digital Room

**Current status (2026-12-06)** — Milestones 01–03 implemented, with substantial milestone 04 slices covering the project gallery, Shopify library, English-first controls, studio branding and local contact briefs. Real CV/contact details and production delivery remain pending. Milestone 05 time/weather controls and animated Uni remain planned. Local verification exists for implemented features, while full milestone 06 production/device review remains pending. See [the current feature guide](docs/portfolio/README.md) for source, screenshots, tests and limitations. Earlier dated handoffs describe their original delivery state.

## Decision log

- 2026-11-07: Implemented the approved in-room Project Gallery and Unime Nail detail as a Milestone 04 slice. See `docs/PROJECT_GALLERY_HANDOFF.md` for verification and the project content editing path. Other Milestone 04 work remains outstanding.
- 2026-11-07: Corrected the shared project name to Unime Nail and its canonical route to `/projects/unime-nail`, preserving redirects from both earlier project URLs. All four resources remain grouped under this one project.
- 2026-11-05: Owner clarified that all current Library entries belong to one project, Unimi Now. All entries and the project wall link to `/projects/unimi-now`; the former project URL redirects for compatibility.
- 2026-11-05: Section Menu with three recorded sections, an existing Cart Drawer component, Preview / README / Notes entry pages and full-project navigation implemented as a scoped Milestone 04 update. See `docs/SECTION_MENU_HANDOFF.md` for validation and missing preview/website/remote access details. Other Milestone 04 work remains outstanding.
- 2026-11-03: English-first interface with a persistent EN / 中文 header button and locally remembered preference implemented as a scoped part of Milestone 04. See `docs/ENGLISH_FIRST_HANDOFF.md`; remaining content features and model refinement are outstanding.
- Selected: **real 3D**, not 2.5D single-background image.
- Frontend: React + TypeScript + Vite + Three.js/React Three Fiber/Drei; use compatible stable versions.
- UI: accessible HTML/React layered over scene, SCSS Modules + shared semantic CSS custom properties.
- Router: shareable content routes; avoid conflicting route/page store states.
- State: scene + environment UI state, lightweight state management (Context or Zustand if justified).
- 3D assets: replaceable `.glb` + procedural geometry fallbacks.
- Layout: open roofless left gym, room divider bookshelf, framed showcase, desk, right scenic window without outdoor rack, Uni bed lower-right.
- Unknown production data is never invented; forms remain demo-only until secure backend exists.

## Execution strategy

Implement **one milestone per Codex task**. The user reviews working output before moving to the next major milestone. Preserve existing repository changes. Use the milestone file as the task contract.

### Phase 1: Functional 3D architecture

| Order | Milestone                                      | Deliverable                                                            | Acceptance gate                                                                              |
| ----- | ---------------------------------------------- | ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| 01    | Foundation (`milestones/01-foundation.md`)     | React/Vite/TS, routes, styles, tooling, shared UI shell                | Install/build/typecheck/lint on machine; design token reused by two UI components            |
| 02    | Scene (`milestones/02-scene.md`)               | Real WebGL 3D geometry, 6 zones, config and camera                     | Can move viewpoint and demonstrate independent meshes/occlusion; missing assets do not crash |
| 03    | Interaction (`milestones/03-interactions.md`)  | Typed hotspot registry, allowed action dispatcher, focus/reset, panels | At least 6 hotspots; keyboard/touch equivalent; camera transitions cancellable               |
| 04    | HTML Features (`milestones/04-ui-features.md`) | Projects, Library, Resume, pricing demo, skills, hobbies               | Normal navigation & direct links; no fabricated production content or fake form submission   |
| 05    | Environment (`milestones/05-environment.md`)   | Morning/sunset/night and sunny/cloudy visual change, manual/auto       | Ambient visual changes real; user settings respected; no false live weather                  |
| 06    | Verification (`milestones/06-verification.md`) | Tests, docs, accessibility/performance audit and handoff               | Appropriate commands run; known issues listed; no unsupported performance/security claims    |

## Later phases (not for automatic implementation)

- **Phase 2:** Replace placeholder objects with normalized modeled GLBs, textures and visual refinement; project content from actual work.
- **Phase 3:** Advanced animations, Uni cat rig, weather effects, premium motion and refined UX.
- **Phase 4:** Real inquiry backend, spam/rate limits, observability, accessibility/performance audit, deployment and SEO/content hardening.

## Out-of-scope guardrails

- The planning kit does not authorize Codex to install packages, modify an existing app or deploy.
- If implementing only Milestone 01, do not implement Milestones 02–06 just because they are listed.
- Do not fetch or publish private personal information without explicit user-provided sources and consent.

## Review checklist for each milestone

- What changed and why?
- Does it meet the target milestone's objective and tests?
- Did it alter unrelated files or produce unrequested packages/models?
- Are references to placeholder vs real data accurate?
- Are missing assets/decisions documented?
