# Foundation progress — 2026-10-24

Plan: `docs/superpowers/plans/2026-10-24-foundation.md`.

- Baseline: documentation only, no package.json, no existing tests, no commits.
- Ruling: user approval of option 1 resolves the architecture difference. Implement the already supplied milestone; no further design approval required for that scope.
- Ruling: unborn repository cannot supply a worktree base; created local `codex/foundation` branch in place. Preserve all existing files; do not commit or publish.
- Ruling: use an existing compatible bundled Node rather than altering the user's system Node installation.
- Preflight: route metadata feeds Header, RouteEffects and PlaceholderPage; all consume the same typed records. Main-content ID shared by skip link and focus manager.
- Task 1 complete: tooling installed and exact direct versions pinned; initial App stub caused all 11 behavior tests to fail on missing elements (observed RED).
- Task 2 complete: separated route shell, UI primitives, typed page records, SCSS tokens and honest scene placeholder. Initial test setup had an incorrect waitFor import and attempted responsive CSS in JSDOM; corrected the harness, leaving responsive layout verification to a real browser.
- Final review: fresh foundation_review agent found inconsistent title matching for case/trailing slash and an expanded menu surviving history navigation.
- Review fixes: added 3 regression cases, observed 3 RED / 11 GREEN; used Router matchPath for metadata and route-keyed HeaderContent to reset disclosure. Updated a stale-element assertion after header remount. Final suite 14/14 GREEN.
- Task 3 complete: actual browser checks at 320, 390, 768 and 1440 CSS-pixel widths; menu Escape/click/history, focus, direct refresh and all production routes observed working. Source primary changed temporarily to #165c61, browser showed both native Button text and ButtonLink background rgb(22,92,97), then source restored to #9c4f35.
- Final commands: typecheck, lint, test (14/14), format:check and build all exit 0. npm install audited 246 packages with 0 known vulnerabilities at installation time. No full security or accessibility certification implied.
- Original ZIP and all 22 archive files verified unchanged. Branch codex/foundation; no commits, pushes or deployment.
