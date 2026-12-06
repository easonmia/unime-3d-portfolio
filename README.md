# Unime Website Studio — Eason’s Room

An interactive 3D portfolio built with React, TypeScript and React Three Fiber. Visitors can explore a room, approach its project wall or bookshelf, and open readable project case studies and Shopify resources.

**Status** — working local prototype, reviewed on 6 December 2026. Source is backed up in the private GitHub repository `easonmia/unime-3d-portfolio`. A public demo remains pending.

![Actual desktop room](docs/portfolio/images/room-desktop.jpg)

## Start reviewing

- [Feature and development-stage guide](docs/portfolio/README.md) links each feature to its source, design references, tests and remaining work.
- [Engineering skills and evidence](docs/portfolio/ENGINEERING_EVIDENCE.md) maps skills to specific code and checks.
- [Engineering case study](docs/portfolio/CASE_STUDY.md) explains architecture, interaction decisions and a reproduced hover defect.
- [Publication checklist](docs/portfolio/GITHUB_RELEASE.md) covers the employer-facing repository, demo, media and attribution.
- [Architecture](docs/ARCHITECTURE.md) explains the scene and HTML boundaries.

## What works

- A procedural 3D room with orbit, zoom, pan and interruptible camera focus.
- A project wall with three equally sized project frames, gentle hover/focus enlargement and route-based details.
- A bookshelf with animated category books and Shopify entries containing Preview, README and Notes.
- English-first content, persistent Chinese switching, a collapsible glass toolbar and contact shortcuts.
- Readable HTML routes and fallback browsing when WebGL is unavailable.
- Local inquiry-brief preparation and copying, with truthful delivery status.

![Actual project wall](docs/portfolio/images/gallery-desktop.jpg)

## Run locally

Use Node.js **22.12+ within the 22 line, or 24+**, following `package.json`. The lockfile is committed.

```bash
npm ci
npm run dev
```

Open `http://127.0.0.1:5173/`. For production build inspection, run `npm run build` followed by `npm run preview`.

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

The 6 December 2026 checkpoint passed type checking, ESLint, 102 tests across 18 files and the production build. Browser checks include project selection, gallery hover entry/exit, desktop presentation and a 390 px viewport. The suite uses jsdom and Three.js unit tests. Mobile device testing and formal accessibility/performance audits remain pending. The WebGL chunk currently triggers Vite’s size warning.

## Source map

| Area                           | Entry point                                      |
| ------------------------------ | ------------------------------------------------ |
| Routes and navigation          | `src/app/`, `src/components/navigation/`         |
| Scene and geometry             | `src/scene/RoomCanvas.tsx`, `src/scene/objects/` |
| Camera and hotspot interaction | `src/scene/camera/`, `src/scene/interaction/`    |
| Project content and details    | `src/data/projects/`, `src/features/projects/`   |
| Shopify library                | `src/data/library/`, `src/features/library/`     |
| Contact and inquiry draft      | `src/features/contact/`                          |
| Language and shared styling    | `src/i18n/`, `src/styles/`                       |

## Current limits and roadmap

Time/weather controls, coordinated room ambience and a rigged Uni cat are planned. CV content, public contact details, demo videos and several project website URLs still need owner-supplied material. The inquiry form currently prepares a local brief. Backend submission, authentication, databases and production deployment are future work.

The current 3D meshes are replaceable procedural geometry. Generated design images in `docs/designs/` are concept references. The images in `docs/portfolio/images/` are browser captures of this implementation.

## Development and attribution

This is an owner-directed project developed with Codex assistance for code, debugging and documentation, plus ImageGen concepts. The repository preserves requirements, design iterations, implementation and verification evidence. Individual contribution claims should describe work the owner can explain and reproduce in an interview. Formal team pull-request history and commercial deployment experience are not established by this checkpoint.

Third-party reference screenshots, product branding, project media, generated concepts and source code have distinct attribution requirements. An open-source license has not yet been selected. Review [publication and media rights](docs/portfolio/GITHUB_RELEASE.md) before distributing those assets.

[Historical Chinese setup notes](docs/README-zh-legacy.md) remain available for context.
