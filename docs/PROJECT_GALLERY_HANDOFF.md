# Project gallery — Milestone 04 content slice

Implemented 2026-11-07 from the [approved gallery and project-detail references](designs/project-gallery-v1/README.md) and [Unime Nail content draft](content/unime-nail-project-draft.md).

The real project-wall hotspot opens `/projects` and moves the camera toward the original frame. The gallery and `/projects/unime-nail` share the mounted room; opening a project centers a larger reading area over the softly blurred room. The camera pose clears the tops of the existing monitors and the HTML aperture follows the projected 3D board. The bookshelf, project-wall mesh, desk, desk accessories, gym and window retain their scene transforms. Filtered results use the projected board. Longer project details scroll inside the centered reading area. At narrow widths or without WebGL, the same content uses normal page flow. Desktop users can also switch between 3D and plain reading.

Unime Nail, My Digital Room, and LOADPLAN Studio are listed. The desktop room uses five 3D frames on the same wood board, with a spare slot and Other projects at the right. Unime Nail is featured at rest. Hovering or keyboard-focusing a project transfers the enlarged size to that frame and eases the previous one back to its resting size. Reduced-motion mode applies the state immediately. All projects / Completed / In progress select progress, and Available for sale is a separate filter. Their query values can be shared, and returning from a project preserves them. Empty combinations display a clear empty state. Unconfirmed progress and sale availability do not create completed or purchasable listings. Each project detail shows a media gallery, purpose, audience, features, process notes and its related Library entries. Configured media and external links can be added without editing the room.

## Files and responsibilities

- `src/data/projects/{types,index,unimeNail}.ts`: project data, registry, route construction and validated public/media URLs. The current Unime Nail content and website configuration moved here from `src/data/library/config.ts`.
- `src/features/projects/`: gallery, independent filters, status, media and detail views, bilingual copy, scoped styles and tests.
- `src/app/{App,RouteEffects}.tsx`, `src/features/home/HomePage.tsx`, `src/scene/RoomExperience.tsx` and styles: shareable routes, focus, Escape/back flow, WebGL/plain selection and existing room integration. Previous project URLs still redirect.
- `src/scene/camera/{GalleryProjection,cameraPresets,CameraController}.tsx` (camera presets are `.ts`), `src/scene/config/sceneConfig.ts`, `src/scene/{RoomCanvas,SceneBoundary}.tsx`, `src/hooks/useWideViewport.ts`: projected aperture, clearance-aware camera, narrow-screen behavior and WebGL failure fallback.
- `src/features/library/`: existing Full Project link resolves each resource's project ID; superseded flat project pages removed. All four current resources retain their URLs and project membership.
- Existing route, language and room interaction tests now expect the gallery heading and its focused state.

## Adding or replacing content

1. Use `src/data/projects/unimeNail.ts` as a template for a new typed project record. Choose a unique lowercase hyphenated `id` and register the record in `src/data/projects/index.ts`. Use `en` and `zh` for readable copy.
2. Set `progress` to `completed`, `in-progress` or `unconfirmed`; set `forSale` separately. An HTTPS `saleUrl` can link to purchase details when `forSale` is enabled. A missing sale URL does not create a checkout.
3. The first `images` entry supplies the 3D cover by default. Set `cover` to use a separate crop. To feature a new project, replace the `future` slot ID in `src/scene/config/galleryFrames.ts` with the project ID. Unfeatured records automatically appear in Other projects. Replace or append image records with alt text and accurate media captions. Put local media under `public/media/` and reference it as `/media/...`.
4. Add `video.src` and optionally `video.poster` and `video.captions` (WebVTT). Video playback is explicit, uses native controls and doesn't autoplay. A valid `websiteUrl` enables a preview card and an outbound website link; arbitrary websites are not framed. Without these fields, the gallery still works and the Video/Website controls explain availability via the pending copy.
5. Add confirmed `contribution` and `results` when supplied. To associate Library resources, set their `project` field to the project ID. Their existing details remain separate Library entries under the same project.

## Verification

- `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm test` (91 tests in 17 files) and `npm run build` passed using Node 24. Existing large WebGL chunk warning remains.
- The three new route-flow tests initially failed before implementation. The current suite covers gallery filtering, honest empty states, return navigation and query preservation, media switching, bilingual content, legacy redirects and four related resources. The media fixture verifies that configured video/caption and HTTPS website controls appear; no actual owner video was available to play.
- Real browser, 1440 × 1000: clicked the actual 3D project wall from the room, checked the camera framing and all three monitors, opened the real project, switched preview and feature content, and toggled out of and back into 3D. Completed and Available for sale can remain enabled simultaneously. The gallery card fits inside the frame without vertical scrolling at this size; details can scroll.
- Real browser, 390 × 844 emulation: gallery-to-detail navigation, English/Chinese switching and readable detail without a canvas or horizontal overflow. Physical phone testing is still outstanding.
- Runtime screenshots: `verification/project-gallery/01-gallery.jpg`, `02-detail.jpg`, `03-mobile-detail.jpg`.

## November 10 wall update

- `src/scene/config/galleryFrames.ts` sets each frame's dimensions, shared baseline and hover scale. `src/scene/objects/GalleryExhibits.tsx` renders each cover as a separate 3D exhibit.
- `GalleryProjection.tsx` aligns the HTML links with the 3D objects. `GalleryWallLinks.tsx` provides pointer and keyboard interaction, and `RouteEffects.tsx` focuses the title when entering or leaving Other projects.
- `src/data/projects/studioProjects.ts` and `public/media/projects/` contain the two added project records and their local screenshots. The LOADPLAN cover is a crop of its example workspace.
- Current screenshots: [overview](verification/project-gallery/04-exhibits-wide.jpg), [wall](verification/project-gallery/05-exhibits-wall.jpg), [hover](verification/project-gallery/06-exhibits-hover.jpg).

## Outstanding project input

Unime Nail’s personal contribution, storefront video/demo and public website URL are still needed. Existing Papillon artwork and newsletter/cart local previews are labeled as such. Arc Carousel remains a documented resource without a supplied preview. Sales terms, checkout, publishing and unrelated room/model changes were outside this slice.
