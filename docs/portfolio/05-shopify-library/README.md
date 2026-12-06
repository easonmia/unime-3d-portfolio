# Shopify section knowledge library

**Status** — Implemented with content gaps, reviewed 6 December 2026.

Connect reusable Shopify work to previews, implementation explanations and project context.

## Functionality

- Three section entries and a Cart Drawer component.
- Preview, README and Notes content with links to the full project.
- Unime Nail entries share one project destination.

## Current stage code

- [src/data/library/config.ts](../../../src/data/library/config.ts)
- [src/data/library/papillon.ts](../../../src/data/library/papillon.ts)
- [src/data/library/newsletter.ts](../../../src/data/library/newsletter.ts)
- [src/data/library/arcCarousel.ts](../../../src/data/library/arcCarousel.ts)
- [src/data/library/cartDrawer.ts](../../../src/data/library/cartDrawer.ts)
- [src/features/library/ResourceReader.tsx](../../../src/features/library/ResourceReader.tsx)
- [src/features/library/ResourceMenu.tsx](../../../src/features/library/ResourceMenu.tsx)

Snapshot `79fdb1d` contains this source together with the other implemented stages. These links describe current code, with historical stage reconstruction pending separate evidence.

## Design and runtime evidence

- [docs/designs/unime-library-journey-v1/02-resource-index.png](../../../docs/designs/unime-library-journey-v1/02-resource-index.png)
- [docs/designs/unime-library-journey-v1/03-resource-reading.png](../../../docs/designs/unime-library-journey-v1/03-resource-reading.png)

Images under `docs/designs` are concepts or earlier iterations. `docs/portfolio/images` contains current runtime captures. Historical verification captures retain their earlier UI and names.

## Verification

- [src/features/library/ResourceFlow.test.tsx](../../../src/features/library/ResourceFlow.test.tsx)

Implemented modules are covered by the repository checks documented in the root README. Automated tests and real-browser checks provide different evidence.

## Interview discussion

Explain the actual customer need, implementation choices and responsive behaviour of each section.

## Remaining work

Some previews are artwork or local captures. Record actual storefront interaction and verify external links.
