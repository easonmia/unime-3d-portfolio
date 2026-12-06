# Milestone 01 — Foundation Implementation Plan

> **For agentic workers:** Execute with superpowers:executing-plans in this session. The user selected React/TSX (option 1) after reviewing the milestone scope; do not reopen that decision.

**Goal:** Deliver the agreed runnable React shell with ordinary navigation, reusable styles, and an honest placeholder for the future real 3D room.

**Architecture:** React/TSX components own their markup and behavior; each component's SCSS Module is separate. Shared palette, spacing, type, motion and radius tokens map into CSS custom properties. URL routes own shareable content; no scene or duplicate page state in this milestone.

**Tech Stack:** React, strict TypeScript, Vite, React Router, Sass, ESLint, Prettier, Vitest and Testing Library. Use a compatible Node runtime already installed locally.

**Spec:** `milestones/01-foundation.md`, `GOALS.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, and the user's approval of option 1 in chat.

## Constraints and decisions

- Implement only Milestone 01. Home, projects, library, resume, about and contact work as HTML routes; unknown routes have a recovery link.
- The reviewed starter kit becomes root project guidance; preserve archival originals and the earlier requirement document.
- No Three.js, GLB, weather, real forms, CV downloads, invented client work or external fonts/analytics.
- Use the supplied latest room illustration with an explicit static-concept label in the scene placeholder; it is not rendered 3D.
- Use warm ivory, natural wood and restrained terracotta. Chinese-first copy with English section labels; no invented biography.
- Repository has no commits, so a linked worktree cannot start from a revision. Use the new local `codex/foundation` branch in the current workspace. No commits, pushes or deployment in this task.
- Existing Node 20.18 does not meet current Vite requirements. Verify with the bundled Node runtime; document that path and standard supported Node setup.

## Review focus

1. Direct route refresh must retain a useful page; production hosting must rewrite to index.html.
2. Mobile menu must close on navigation and Escape; hidden links must not trap keyboard users.
3. Navigation must update document titles and move focus to the main content after route changes.
4. Missing real CV/contact data must never create a fake download or false submission result.
5. Changing the primary token must update two real consumers; small screens must not scroll horizontally.

## Task 1: Project tooling and route contract

Files: `package.json`, lockfile, Vite/TypeScript/ESLint/Prettier config, `src/test/setup.ts`, `src/app/App.test.tsx`.

- [x] Add configuration and dependencies; record exact locked versions.
- [x] Write behavior tests for direct routes, recovery, unavailable content and menu/focus transitions; observe the missing-application failure before writing application code.

## Task 2: Component shell and visual foundation

Files: `src/app/{App,AppShell,RouteEffects}.tsx`, `src/components/navigation/`, `src/components/ui/`, `src/features/home/`, `src/features/pages/`, `src/data/pages.ts`, `src/scene/ScenePlaceholder.tsx`, `src/styles/`, `src/main.tsx`, `index.html`, `public/favicon.svg`.

Interfaces: App takes an existing Router context; browser entry uses BrowserRouter and tests use MemoryRouter. Header uses internal React Router links and a controlled mobile disclosure. Page metadata is typed data. Button, ButtonLink and Panel expose native accessible elements. ScenePlaceholder exposes a static image with text identifying the future scene area.

- [x] Implement focused components with Chinese purpose comments, separate SCSS and semantic tokens.
- [x] Make route/menu/focus/content tests pass; run typecheck, lint and build.

## Task 3: Browser verification and handoff

Files: `README.md`, `docs/需求核对.md`, `docs/FOUNDATION_HANDOFF.md`, `docs/superpowers/plans/2026-10-24-foundation-progress.md`.

- [x] Inspect desktop and mobile in browser, direct refresh, back, keyboard, menu, scene label and absence of fake actions.
- [x] Temporarily change the shared primary source token and observe browser consumers (browser evaluation is read-only); verify ButtonLink and button update, then restore.
- [x] Run test suite, typecheck, lint, format check, build and dependency audit; record actual results and limitations.
- [x] Final review against this scope; leave a running local preview and a documented next milestone.
