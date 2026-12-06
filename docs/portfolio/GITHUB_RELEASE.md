# Employer-facing GitHub release

## Repository positioning

Suggested repository name `unime-3d-portfolio`. Display name `Unime Website Studio — Eason’s Room`. Suggested description `Interactive React + TypeScript portfolio with a Three.js room, animated bookshelf, case studies and HTML fallback.`

Keep one primary application repository. Source, design references and documentation are assets within the project. A GitHub Projects board can track delivery tasks once the repository is hosted. Selected reusable components can become their own libraries when they have independent use cases and maintenance plans.

Pin this repository on the GitHub profile alongside the Shopify project/library and LOADPLAN when those repositories have suitable public content. Each project should explain its own problem, responsibilities and current limitations.

## Employer review paths

| Reviewer                  | First evidence                                                           | Follow-through                                                   |
| ------------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| HR / recruiter            | English summary, screenshot, real demo URL and concise CV project bullet | Clear project status and contribution                            |
| Frontend lead             | Route flow, responsive UI, keyboard/fallback behaviour                   | Component boundaries, state, tests and loading behaviour         |
| Software engineering lead | Case study and reproduced defect                                         | Data contracts, failure handling, validation and maintainability |
| Product / design reviewer | Intended user journey and design-to-runtime comparison                   | Reasons for revisions and actual usability observations          |

These are recommended review paths, not claims about a particular employer’s screening process.

## Before publishing

- [x] Save a reproducible current-code checkpoint with lockfile.
- [x] Provide an English root README and per-module documentation.
- [x] Link code, designs, tests and current browser screenshots.
- [x] Clearly identify planned time/weather, cat animation and incomplete contact content.
- [ ] Choose repository owner/name, visibility and the desired public branch.
- [ ] Review reference-image rights, screenshots, product/customer data and old generation metadata in the complete Git history.
- [ ] Decide source-code licensing and separately document image/media permissions.
- [ ] Configure a production demo with a real URL, HTTPS and SPA rewrites for direct project/library links.
- [ ] Verify installation from a clean clone using the committed Node range and lockfile.
- [ ] Configure a CI workflow for typecheck, lint, tests and build, then show a real passing run.
- [ ] Add a 30–60 second screen recording of the implemented room and bookshelf.
- [ ] Add genuine CV/contact details and approved project links.
- [ ] Measure loading, rendering and keyboard/touch use on target devices.
- [ ] Add release notes and tag the reviewed public candidate.

The private GitHub repository `easonmia/unime-3d-portfolio` now stores both original commits and checkpoint tags on its `main` branch. `origin` is configured locally. A hosted demo, remote CI and a reviewed public release remain pending.

## Local checkpoint and history

The first commit `79fdb1d0d5a22442d11bfcee04d43a570455e7fe` captures the entire working tree. Tag `checkpoint/2026-12-06-gallery-hover` identifies the preserved application state. A subsequent documentation commit adds this portfolio pack. Earlier development phases have design/implementation records, but no separate Git snapshots.

An inspection worktree can be created from the checkpoint when needed. Future stage tags should reference the actual tested commit at the time of completion. Do not describe the current tag as a deployed release.

## Assets and privacy

The local snapshot includes `docs/source`, older design HTML, generated-image metadata, third-party reference screenshots and historical handoff notes. These are useful for recovery. Public distribution needs an explicit asset-rights review. Local paths can appear in old provenance records. The baseline scan checked common token/private-key patterns; it was not a complete credential or copyright audit.

A public candidate can be prepared from the preserved snapshot with reviewed files and sanitised documentation. Deleting a file from the newest commit alone leaves its old version in history. Agree on the public history before the first remote push.

The generic source license and third-party media rights require separate decisions. An MIT code license, if chosen by the owner, would not automatically grant rights to all images or trademarks.

## Ongoing feature delivery

For each accepted feature, record the user need, design or screenshot, changed source, automated checks, browser/device check, known limitations, commit and release tag. Explain genuine failures and fixes. Use PRs prospectively to show review quality and decision-making. Solo local commits do not establish prior team-review experience.

## Sources

GitHub recommends repository READMEs and describes branch/review practices and security features in its [repository guidance](https://docs.github.com/en/repositories/creating-and-managing-repositories/best-practices-for-repositories).
