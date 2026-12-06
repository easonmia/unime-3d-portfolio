---
name: code-change-verification
description: Verify, review, stabilize, or hand off a code change in My Digital Room by checking TypeScript, lint, tests, build, important browser flows, WebGL fallback, accessibility and secure defaults. Use after implementation or when asked to review a change; do not claim checks that were not executed.
---

# Change verification workflow

1. Read applicable `AGENTS.md`, relevant milestone and `docs/SECURITY.md` if security-sensitive.
2. Inspect the diff and affected dependencies first. Confirm scope and whether new packages, external scripts, endpoints or secrets were introduced.
3. Run existing project scripts **only when available**: typecheck, lint, relevant unit tests and production build. For interactive changes, run browser/E2E checks when available.
4. Inspect safety: no client secret exposure, unsafe HTML injection, executable config, bogus contact/quote success, unvalidated links or unannounced analytics.
5. Check accessibility basics: accessible alternatives to 3D, visible focus, keyboard/touch, reduced motion and workable direct routes.
6. For scene changes verify real perspective/3D mesh, independent click IDs, missing asset fallback, reset camera and appropriate UI performance.
7. Record observed output and failures. Fix scoped regressions if permitted; otherwise list blockers clearly. Never claim absolute security, accessibility certification or performance from assumption.
8. Final handoff: summary, files, exact validation commands + results, residual risks and next recommended task.

**Do not:** trigger full app redesign, change unrelated UI or deploy without explicit request.
