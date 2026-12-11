# Shopify Library portfolio audit

## Scope and backup
Only the personal room project changed. No Shopify files, branches, themes or store settings were changed. No publication, commits, pushes or PRs were made for this task. Pre-edit Git history backup: `/private/tmp/unime-library-before-20261208.bundle`; the personal room working tree was clean before implementation.

## Evidence checked
Read `section-index.md`, the five named Library READMEs, related source layouts, popup form/lifecycle source, cart event/state documentation and source, and actual arc-carousel theme logic. Local checkout: `uni-horizon-nails-buttons-full-img-second`, origin `easonmia/Shopify-Project`, branch `feature/buttons-full-img-second`, commit `25c7c297a4c3eb7c36a764eed19f60465b941bf3`. Authenticated GitHub API confirmed the branch commit and the section directories at that commit. Links are pinned to that snapshot, not claimed to be the latest source forever. Permission-free visitor access was not established; the UI notes possible repository access requirements.

Other local names were not treated as evidence of freshness. A focused filename search found Rewards design-reference assets, not sufficient implementation screenshots; neither Rewards nor Arc was promoted on that basis. This is not an exhaustive visual audit of every image in all checkouts.

## Editorial decisions
- Papillon Garden: featured Section. Existing desktop/mobile campaign artwork remains explicitly labeled **Campaign artwork**. Raster CTA graphics do not submit or navigate. Source documentation describes the separate editable HTML CTA, responsive art layers, schema configuration and motion/accessibility choices. Live theme visual QA is pending.
- Newsletter Popup: featured Section. Desktop/mobile local previews plus the real local teaser image. Lifecycle is explained in README: popup → dismiss → teaser → reopen. The overview board was inspected but excluded from the implementation gallery: it is a design concept with different artwork and conceptual success text. No fake recording or live signup form was added. Discount generation/welcome email remain Shopify configuration concerns.
- Cart Drawer: featured Component. The previous desktop/mobile files show Soft Pearl variant selection, not the main cart. They are preserved. New main cover uses `cart-recommendations-bottom-peek.png`: actual local fixture cart list, estimated total, shipping message and recommendations. Placeholder product images and absent quantity controls are explicitly noted. Desktop/mobile variant selection are subsequent states. The threshold comparison is labeled top/reference versus bottom/local implementation. Header-only empty image was rejected as a main cover. Source is multi-file, with Ajax/cart:update and Shopify-returned prices; fixture screenshots do not prove live Shopify integration.
- Arc Drag Media Carousel: a secondary text development record on Library home, still directly accessible and labeled in the Sections menu. Theme source has pointer/media/autoplay/reduced-motion logic, but Library README remains a placeholder; no preview or touch/keyboard validation invented.
- Rewards: not added. Seven Liquid sections and JSON template exist; visual evidence is inadequate. It is a marketing page, not a live loyalty wallet, tier or redemption integration. Add to a Pages category only after evidence exists.

## Implementation
Existing Preview / README / Notes and project relationship are retained. Resource metadata supplies selection, technologies, reviewed source paths and structured gallery assets. Homepage counts derive from featured data and empty categories remain hidden. Source files are listed in README; deep links target the reviewed snapshot. Absent live-site links are omitted from the Library detail footer rather than shown as a primary coming-soon action.

The gallery uses native focusable buttons with pressed state, meaningful image labels, full-image links and a recoverable image-error message. Existing tab arrow navigation is retained. Image selection resets per resource key. SCSS remains scoped and token-based; no new animation is introduced. Long figure heights no longer shrink behind controls in spatial books. Narrow Library readers bypass room rendering and show HTML directly so 3D startup does not delay content. Desktop book/room behavior remains.

## Assets and performance
`docs/library-asset-manifest.json` records original paths, SHA-256 and original/optimized bytes. All original files remain intact. `public/media/library/optimized/` contains JPEG derivatives (quality 78, max 1600px) and 720px list thumbnails, without cropping key content. Resource image dimensions are declared and list images are lazy/async. The gallery loads only its selected full image; source files/Liquid do not execute in this site. Existing six original PNGs remain for provenance and old references.

## Validation
- Typecheck and lint passed.
- Full unit suite: 19 files, 111 tests passed after content/gallery changes; final verification recorded in task handoff.
- Production build passed, with existing >500KB room chunk warning (no new renderer dependency).
- Local Chrome desktop Library inspected; correct featured count and source/media labels.
- Cart mobile-variant selection, keyboard arrow tab switch to Notes, long-image no-overlap layout inspected.
- 390×844 viewport: direct Cart detail, refresh and Component Menu return worked; Newsletter teaser selection, Chinese switch and refresh worked. Narrow detail contains readable HTML without waiting for scene load.
- Captured browser error logs empty for the tested flows. This is viewport simulation, not an actual iPhone test, nor a live-store checkout/form test.

## Remaining material
Papillon needs storefront captures and interaction evidence. Newsletter needs a verified theme lifecycle recording and configured native submission checks. Cart needs complete desktop/mobile real-theme cart captures (including quantity/empty/loading/error states), variant handoff and price update checks. Arc needs honest previews and complete documentation. Rewards needs implementation desktop/mobile/FAQ media before listing. No business metrics or production deployment claims are made.
