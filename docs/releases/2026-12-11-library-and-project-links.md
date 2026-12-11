# Library and project links release

## Authorized scope
Publish the pending, previously reviewed Shopify Library curation plus the user-supplied Unime Nail and UniLoad Plan website links. No Shopify theme or backend changes.

## Changes
Three featured works (Papillon Garden, Newsletter Popup, Cart Drawer), evidence labels, structured galleries, source snapshots, technical README/Notes, secondary Arc development record, optimized images, and HTML-only narrow Library reading. Unime Nail links to https://unimenails.com/ and UniLoad Plan to https://uniloadplan.unimestudio.com/; related Library links inherit project data.

## Verification
Typecheck, lint, 112 tests across 19 files and production build passed before release. A TypeScript-incompatible `exact` option in a new test was corrected during the final checks. Existing room bundle warning remains. Browser Library checks were performed in the prior task; production checks are recorded in the delivery response. This release does not certify real Shopify integration or unrestricted source-repository access.

## Backup and rollback
Before-release working files: `/private/tmp/unime-before-publish-20261211.tar.gz`. Git history: `/private/tmp/unime-before-publish-20261211.bundle`. Main before release: `455e52f`. Revert the release PR through a new PR or restore the previous Cloudflare production deployment if regression is found. Source audit and asset provenance: `docs/portfolio/SHOPIFY_LIBRARY_AUDIT.md` and `docs/library-asset-manifest.json`.
