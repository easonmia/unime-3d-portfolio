# Project gallery and case studies

**Status** — Implemented, reviewed 6 December 2026.

Show separate projects on a physical wall and open media and case-study content.

## Functionality

- Three equal-size project exhibits at rest; only the hovered/focused project enlarges.
- Stable projected HTML hit areas follow the actual wall geometry.
- Filters and the Future project frame were removed after visual feedback.
- Project details support images and optional video/website content with honest unavailable states.

## Current stage code

- [src/scene/config/galleryFrames.ts](../../../src/scene/config/galleryFrames.ts)
- [src/scene/objects/GalleryExhibits.tsx](../../../src/scene/objects/GalleryExhibits.tsx)
- [src/scene/camera/GalleryProjection.tsx](../../../src/scene/camera/GalleryProjection.tsx)
- [src/features/projects/GalleryWallLinks.tsx](../../../src/features/projects/GalleryWallLinks.tsx)
- [src/features/projects/ProjectDetail.tsx](../../../src/features/projects/ProjectDetail.tsx)
- [src/data/projects/unimeNail.ts](../../../src/data/projects/unimeNail.ts)

Snapshot `79fdb1d` contains this source together with the other implemented stages. These links describe current code, with historical stage reconstruction pending separate evidence.

## Design and runtime evidence

- [docs/portfolio/images/gallery-desktop.jpg](../../../docs/portfolio/images/gallery-desktop.jpg)
- [docs/designs/project-gallery-multi-project-detail.jpg](../../../docs/designs/project-gallery-multi-project-detail.jpg)

Images under `docs/designs` are concepts or earlier iterations. `docs/portfolio/images` contains current runtime captures. Historical verification captures retain their earlier UI and names.

## Verification

- [src/scene/config/galleryFrames.test.ts](../../../src/scene/config/galleryFrames.test.ts)
- [src/features/projects/ProjectFlow.test.tsx](../../../src/features/projects/ProjectFlow.test.tsx)
- [src/features/projects/ProjectMedia.test.tsx](../../../src/features/projects/ProjectMedia.test.tsx)

Implemented modules are covered by the repository checks documented in the root README. Automated tests and real-browser checks provide different evidence.

## Interview discussion

Demonstrate the bottom-entry hover bug and explain which input layer owns gallery state.

## Remaining work

Add approved recordings and real project links. Treat earlier detail designs as iterations.
