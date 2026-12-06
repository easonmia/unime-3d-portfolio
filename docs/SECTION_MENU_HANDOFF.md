# Section Menu — Milestone 04 content slice

**Current editing location:** Unime Nail project metadata and the future website URL now live in `src/data/projects/unimeNail.ts`. See [Project Gallery handoff](PROJECT_GALLERY_HANDOFF.md) for the expanded gallery and project details.

## Current project name — 2026-11-07

The owner corrected the project name to **Unime Nail**. The current canonical page is `/projects/unime-nail`; `/projects/unimi-now` and `/projects/unime-nails` redirect there. All four Library entries, resource labels, bilingual project copy, project-wall navigation and page titles use the corrected name. The earlier naming notes and screenshots below are historical. This is a naming/route correction; project grouping and room geometry are unchanged.

Verification rerun: lint, 87 tests in 15 files, production build (including TypeScript compilation) and formatting check passed. Existing large 3D chunk warning remains. Browser navigation through `/projects/unimi-now` redirected to `/projects/unime-nail`, showing the corrected heading/title and all four resource links. The local preview service was restarted on port 5173.

Date: 2026-11-05. Implemented the requested menu and client-facing entry pages within the existing centered 3D reading experience. This does not complete all of Milestone 04.

## Result

- The Sections volume opens `/library/sections`, showing Papillon Garden, Newsletter Popup and Arc Drag Media Carousel, plus the configured GitHub repository link.
- Entries use Preview / README / Notes. README explains the need, behavior and design choices; Notes records implementation context and remaining review. Code, copy-code and installation Guide are removed from the rendered interface and raw source is no longer imported into the client bundle.
- Details return to their category menu; closing the menu returns to the bookshelf. The mounted room and expanded physical volume remain in place between menu and detail routes. Keyboard Escape supports the same sequence.
- Each entry links to the single Unimi Now project at `/projects/unimi-now`, which lists all three sections and Cart Drawer together. The previous `/projects/unime-nails` URL redirects to this page. The project website remains plain “coming soon” text until an actual HTTPS URL is supplied.
- Components now has an existing Cart Drawer entry with desktop/mobile preview evidence. The existing Rewards full-page record is a candidate for a future project/page case study; it has not been imported as a component.
- English remains the default; the existing EN / 中文 control switches menu, entry and project content.

## Files and editing points

- `src/data/library/types.ts`, `config.ts`, `papillon.ts`, `newsletter.ts`, `arcCarousel.ts`, `cartDrawer.ts`, and `src/data/resources.ts`: typed registry, content stories, evidence labels, GitHub URL and website configuration. Add future entries as small modules and register them here.
- `src/features/library/ResourceMenu.tsx`, `ResourceMedia.tsx`, `ProjectLinks.tsx` and their SCSS Modules: category index, truthful media fallback, project navigation and website placeholder.
- `ResourceReader.tsx`, `ReaderTabs.tsx`, `ResourcePanel.tsx`, `ResourceTile.tsx`, `LibraryPages.tsx`, `copy.ts`, and related library SCSS Modules: new tabs, readable content, return paths, category navigation and bilingual labels.
- `src/App.tsx`, `src/app/RouteEffects.tsx`, room feature integration, category-book metadata, `src/data/pages.ts`, and `src/i18n/english.ts`: route-owned menu state, focus/title handling, category actions and current content counts.
- `public/media/library/`: copied original Newsletter and Cart Drawer preview images. `docs/verification/section-menu/asset-provenance.json` records their sources, hashes and byte equality.
- `ResourceFlow.test.tsx` and `RoomInspection.test.tsx`: menu/detail/return, keyboard tabs, bilingual content, placeholders, project links, category CTA and unknown-route coverage.

Existing archived Papillon source files are preserved as local references. No Shopify theme files, remote repositories, packages or model assets were changed.

## Verification

Executed typecheck, lint, full Vitest suite (87 tests in 15 files), production build and Prettier check successfully. Final production build uses Node 24.22.1. Existing large 3D chunk warning remains; these checks do not establish a performance budget or physical-phone validation.

Actual browser checks covered the English desktop menu, all three Section routes, README, Chinese Notes, keyboard tab behavior, detail/menu/shelf return, 390px mobile layout, Components → Cart Drawer, project navigation, and missing website/preview states. No horizontal overflow was observed in the checked menu views. Screenshots are saved under `docs/verification/section-menu/`:

1. `01-section-menu.png` — English desktop index.
2. `02-newsletter-readme.png` — need, effects and project links.
3. `03-notes-chinese.png` — Chinese Notes.
4. `04-mobile-menu.png` — 390px menu.
5. `05-preview-pending.png` — carousel preview placeholder.
6. `06-component-entry.png` — Cart Drawer.
7. `07-project-placeholder.png` — full project with honest website placeholder.

## Open items

The owner clarified that all current entries belong to **Unimi Now**. Project cards, resource labels, bilingual descriptions, route titles and the project-wall destination now use that name. The screenshots above predate this naming correction; they document the unchanged menu layout and interactions.

After this correction, `npm run typecheck`, `npm run lint`, `npm test` (87 tests / 15 files) and `npm run build` passed again. Browser activation of Papillon Garden's View full project opened `/projects/unimi-now`, with the correct heading/title and links to all four entries. The existing route-flow test also verifies the legacy URL redirect. The existing large 3D chunk warning remains.

- Arc Drag Media Carousel has source-reviewed notes but no supplied screenshot; its preview is explicitly pending. Newsletter and Cart Drawer media are existing development/fixture screenshots, not proof of current production-store behavior.
- GitHub root URL is configured from the existing local remote. The current connector returned 404, so remote contents/public accessibility were not verified and no automatic synchronization was implemented.
- Supply the actual project website URL in `src/data/library/config.ts` when available.
- Browser mobile emulation is verified; physical-device behavior remains unverified. Model realism, deployment and additional project/page content are outside this slice.
