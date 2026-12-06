# Project gallery and details implementation plan

**Goal:** Implement the approved gallery and project-detail references as a scoped Milestone 04 slice. Keep the real room and existing furniture transforms. Use the content draft and existing media; only Unime Nail is a real project at present.

**Architecture:** `/projects` and `/projects/:slug` share the mounted RoomExperience with the home/library readers. The project-wall hotspot enters `/projects`; the route determines whether the gallery or detail is open. Desktop frames the real gallery board and projects its aperture to the HTML content layer. Narrow screens and WebGL failure use the same accessible content in normal flow. Gallery progress and sale filters are independent URL query values and return from a project intact.

- [x] Add route-flow tests: real project only; independent filters and honest empty states; project navigation, Escape and filter retention; asset labels, no fake video/website action; multilingual content and legacy routes. Run RED.
- [x] Add typed project records and media/config helpers under `src/data/projects/`. Preserve Unime Nail's ID, links and four related Library entries; no invented status or sales. Replace placeholder project pages with `src/features/projects/` gallery, card, detail and media components using scoped SCSS and existing tokens.
- [x] Integrate gallery routes into `App`, `HomePage`, `RoomExperience` and metadata. Keep fallback hotspot navigation and direct URLs. Use a focused camera preset and a small scene projection adapter for the existing gallery geometry. Do not reposition desk, bookshelf, gym or window.
- [x] Confirm functional tests, typecheck, lint, formatting, build, actual desktop camera/HTML alignment, return flow, and narrow/no-WebGL browsing. Document how to add a project and the remaining role/status/media input.

No package additions, public deployment, Shopify changes, checkout or contact backend. The product status and author's role are left unconfirmed. Use the project data record for future content replacement, not hardcoded project labels in meshes.
