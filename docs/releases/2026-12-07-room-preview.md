# Room preview fallback — 2026-12-07

## Problem and evidence
The user reports the room loads on iPhone 16 but fails on their iPhone 11. A prior real-device mirroring check reproduced the unavailable screen, and the independent WebGL2 check also failed in that browser. This establishes a current browser capability failure, not an iPhone model-wide incompatibility or confirmed device-setting cause.

## Behavior
- WebGL2 capability check failure, caught renderer errors and context loss use a labeled HTML room preview instead of the large error screen.
- The existing real-scene capture `/media/projects/digital-room.jpg` is reused; it depicts an earlier room revision, not the exact current furnishings. Replace this asset after future scene changes.
- Projects, Library and About me are ordinary route links. Existing header/CV/contact/quote controls remain available.
- While the lazy 3D chunk loads, the same preview offers immediate navigation and “Continue without 3D”. There is no arbitrary timeout or automatic retry loop.
- “Try 3D” invokes the existing capability check and retry logic. Unsupported browsers continue to show the usable preview.
- If the preview image fails, welcome text and all route links remain usable.
- English default; Chinese copy follows the existing locale. No new dependencies, remote assets, telemetry, credentials, APIs or backend changes.

## Files
- `src/features/room-preview/RoomPreview.tsx`: accessible reusable preview/loading view.
- `src/features/room-preview/RoomPreview.module.scss`: scoped responsive token-based styles.
- `src/features/room-preview/RoomPreview.test.tsx`: missing image, loading escape, explicit retry coverage.
- `src/scene/RoomExperience.tsx`: use preview in unavailable/plain/Suspense states.
- `src/app/App.test.tsx`: route-level unsupported-WebGL regression coverage.

## Validation executed
- Regression test failed before implementation (preview heading absent), passed after implementation.
- `npm run typecheck`: passed.
- `npm run lint`: passed.
- `npm test`: 19 files / 105 tests passed.
- `npm run build`: passed; existing 1.03 MB room chunk warning remains.
- Local Chrome: real 3D loaded; menu “Browse without 3D” entered preview; 390×844 responsive screenshot inspected; preview Library link opened the readable library route; captured error log empty.
- Missing WebGL and image error behavior covered by automated tests. Browser screenshots use manual plain mode, not a real GPU failure.

## Boundaries / pending checks
This does not re-enable WebGL2 when blocked by the browser/OS. No real iPhone run of the new build has occurred yet. Keyboard/screen-reader certification, all-device support and complete security auditing are not claimed. The UI remains React-dependent; disabled JavaScript is out of scope. Initial renderer construction hangs after chunk load are not given an automatic watchdog in this change.

## Backup, review and rollout
Pre-change working tree was clean at `205bc80`. Full Git backup: `/private/tmp/unime-backups/room-before-fallback-20261207.bundle`. Work branch: `codex/mobile-room-fallback`.

Open a PR to `main`; do not merge automatically. Validate the branch preview on the user's iPhone 11 (automatic preview, image visible, Library/Projects/Contact links, Try 3D stays usable) and iPhone 16 (real 3D loads) before merging. Cloudflare production follows main, so merging may trigger production deployment. For rollback, revert this change through another PR or select the preceding Cloudflare deployment. The bundle provides a local emergency history backup and is not uploaded as website content.

## Follow-up: explanatory status copy
Distinguish failed initialization (Room preview mode; browser could not start 3D), pending loading (Preparing the 3D room), and voluntary lightweight browsing (neutral copy). Chinese equivalents included. No device-wide incompatibility claim. The message remains a small inline status rather than an alert/modal. Added three state regression tests; typecheck, lint, all 108 tests and production build passed. Existing bundle warning remains. New backup before this change: `/private/tmp/unime-backups/room-before-preview-copy-20261207.bundle`. Device acceptance and production rollout remain pending.
