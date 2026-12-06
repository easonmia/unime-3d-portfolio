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

## Design and runtime evidence

- [docs/designs/unime-library-journey-v1/02-resource-index.png](../../../docs/designs/unime-library-journey-v1/02-resource-index.png)
- [docs/designs/unime-library-journey-v1/03-resource-reading.png](../../../docs/designs/unime-library-journey-v1/03-resource-reading.png)

## Verification

- [src/features/library/ResourceFlow.test.tsx](../../../src/features/library/ResourceFlow.test.tsx)

## Interview discussion

Explain the actual customer need, implementation choices and responsive behaviour of each section.

## Remaining work

Some previews are artwork or local captures. Record actual storefront interaction and verify external links.
