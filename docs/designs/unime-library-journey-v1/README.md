# UNIME project → Library journey

2026-11-03. Design-only continuation of the existing English-first My Digital Room. Three independent built-in ImageGen calls illustrate three connected states of the previously selected spatial reading concept. No website source code, dependencies, GitHub contents or Shopify theme were changed.

## Recommended next milestone slice

Deliver one coherent UNIME Nails project case and one complete Papillon Garden resource journey first. Then add Cart Drawer and Newsletter Popup using the same content structure. Detailed room modelling and bulk archive imports can follow. The client should understand the visual result and purpose before choosing technical depth.

## Screens in displayed order

1. `01-project-frame.png`: selected gallery frame pulls forward and becomes an upright project exhibition surface; one project introduction links to related resources.
2. `02-resource-index.png`: selected category volume opens into a visual table of contents; filter by project, find an entry, preview its imagery, then open it. The three example entries demonstrate linked UNIME resources. Final strict taxonomy must put Cart Drawer in Components / interaction patterns, with a cross-reference from related Sections, rather than treating it as a standalone Liquid section.
3. `03-resource-reading.png`: selected resource is readable in the centered enlarged book. Visual preview and purpose on one page; Preview / Guide / Code on the other. Preview is the proposed default; the screenshot selects Code solely to show optional technical depth.

Each image was requested at 1440×1024; generated output is 1487×1058. Static mockups do not verify dimensions, animations, geometry or responsive behavior. Exact prompts are stored alongside the images; generation records include hashes and original paths.

## Project and resource relationships

- A project is a complete case study: description, supplied role/scope, actual images, design decisions and an optional verified public site link.
- A resource is one reusable section, component, snippet or guide. It has an explicit kind, related project ID and stable slug. A component can require multiple files; don't imply it is a one-file drop-in section.
- Proposed shareable routes: `/projects/unime-nails` and `/library/papillon-garden`. These detail routes do not exist in the current implementation; build only after a separate implementation request.
- Both the room object and normal HTML list lead to the same content record. Closing spatial inspection returns to the same shelf / frame. Returning from a resource restores category, project filter and selected entry.
- Related resources link from the project; “View project” links back from each resource. Existing projects can add verified live URLs and approved repository links individually.
- Preserve the four category volumes Components / Sections / Snippets / Docs. New entries should not require new book geometry.

## Contents of one resource record

| Field | Meaning |
|---|---|
| Stable ID and slug | One durable resource identity and shareable route |
| Project ID | Example: `unime-nails` |
| Kind / category | Section, component, snippet or guide |
| English + Chinese title/summary | English displayed first; no runtime translation of code |
| Desktop/mobile images | Exact files, alt text, original ratio, source and evidence type |
| Interaction clip | Optional short video plus a static fallback |
| Purpose / behavior | Plain-English purpose, supported states, use cases |
| Guide | Settings, integration steps, dependencies and limitations |
| Source files | Selected approved paths, version/ref, public URL if accessible |
| Source visibility | Public excerpt, full public source, or unavailable / on request |
| Evidence | Artwork vs local fixture vs actual storefront; never conflate them |
| Review status | What is actually verified; omit unsupported business metrics |

## Practical import path

1. Select a small entry from the existing `shopify-section-library/sections/<slug>/` rather than copying an entire theme.
2. Reuse `README.md` for purpose/features, `usage.md` for setup, `dependencies.md` for required files, and `notes.md` for editorial context. Write a shorter client-facing English version, with Chinese companion copy.
3. Bring only chosen screenshots into the portfolio content assets. Existing preview images include local fixtures; label those as local previews. Campaign artwork must be labeled artwork. Replace them with verified storefront screenshots when available.
4. Select which code excerpts/files are intended for public display. A repository link alone does not grant visitors access to a private repository. Start with curated content stored with the site; optional automation can import approved records at build time later. No GitHub token belongs in the browser.
5. Create one content record, link it to its project, and verify desktop/mobile and no-WebGL reading. Adding the next resource uses the same structure, not a new scene object or page implementation.

GitHub remote was read from the local checkout as `easonmia/Shopify-Project`. The connected GitHub `get_repo` call returned 404, so the remote branch, public visibility and current remote contents were not inspected. This round uses the available local checkout only and does not assert remote freshness. Do not silently publish private code or expose preview/authentication URLs.

## Interaction proposal

- Project wall: restrained frame hover/lift; activation approaches the frame and opens the selected project as a spatial exhibition surface.
- Library shelf: subtle book pull-out/lift on hover or keyboard focus; tap/click centers and straightens the volume, then opens it.
- Index: hover/focus reveals selection; tap is sufficient, never hover-only. Resource changes replace the page content with a brief interruptible page movement; geometry isn't duplicated.
- Detail: large preview, optional desktop/mobile switch when both assets exist, readable guide, optional exact code excerpt with working copy feedback only when implemented. A demo is either a labelled video or an isolated interactive example; an image is not called a live demo.
- Close/Escape: resource → category index → original room. Retain the original transforms and route-owned content state.
- Mobile: a single readable page with image first, sticky Preview / Guide / Code controls, simple back navigation and reduced motion. Two tiny unreadable book pages are not an acceptable phone layout.
- Maintain English default and the visible EN / 中文 button. Translation does not change scene identity, camera or selected resource.

## Other worthwhile content

Client-facing additions can include campaign launches, shopping flows, responsive before/after comparisons and short design-decision stories. Technical additions can include reusable Liquid patterns, configuration recipes, accessibility notes and resolved integration problems. Include each only when the actual material exists; some local index rows are documentation placeholders.

## Grounding / exact references

- Fresh browser captures: `references/current-room.png`, `references/current-book.png`.
- Previously accepted book shape: `../library-reading-v2/centered-section-reading.png` (its background furniture is not authoritative).
- `references/papillon-campaign-artwork.png`: copied from the supplied local Papillon Garden campaign design; artwork, not a storefront screenshot.
- `references/cart-drawer-local-preview.png` and `references/newsletter-local-preview.png`: copied from local Library preview assets; not evidence of live theme deployment.
- Local source checkout: `/Users/weipeisen/Desktop/Code-代码相关/Unime-nails/uni-horizon-nails-buttons-full-img-second/shopify-section-library/`.
- Papillon excerpt derives from `sections/unime-papillon-garden/source/sections/unime-papillon-garden.liquid`; generated text must be replaced with exact HTML code content when implemented.

## Known visual limits and verification

Generated room details remain approximate, and the catalog view introduces a wood-toned foreground surface; this does not authorize a new table or furniture movement. The project image's first related-resource thumbnail is not a precise Papillon mapping. Generated preview typography, nail product details and code glyphs must never substitute for original source assets. Keep all three monitors, bookshelf orientation, desk/shelf gap and fixed exterior under the existing `SCENE_SPATIAL_CONTINUITY.md` contract.

Inspected the local index/README files and attached source images, captured the current browser, and inspected all generated results. Files changed are design images, reference copies, prompts, metadata and this README only. No code tests/build were run because application code was not edited. Animations and mobile mockups remain proposals, not runtime verification.
