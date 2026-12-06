# English-first interface

User request: clients mainly speak English; default all current content to English and add a prominent language button. Scope is Milestone 04 language support only. Model refinement is discussed, not authorized in this change.

Design: a persistent EN / 中文 button at the right of the header, outside the mobile menu. First visit uses English regardless of browser language. Remember explicit English/Chinese preference locally; unavailable storage must not break the app. Change readable copy, accessible labels, document language/title/description without navigating or resetting scene inspection. Keep brand, technical names and route IDs stable. Use React context and a centralized dictionary, no dependency.

Implementation:
1. Add failing English-default, toggle/persistence, route-title, blocked-storage and active-panel preservation tests.
2. Add isolated locale state, translation dictionary and hook; wrap App once. Add LanguageToggle with its own SCSS Module and existing tokens. Header keeps it visible at 320px.
3. Translate all current pages, scene controls, books, hotspots and HTML fallback at the render boundary. Preserve geometry and stable action IDs.
4. Update existing user-visible regression expectations to English. Run typecheck, lint, full tests, formatting and build. Verify both languages, refresh persistence, responsive layout and active 3D inspection in browser.

No fabricated content, package install, Blender connection, geometry change, Git upload or deployment. Existing route pages remain honest placeholders. Future content should supply authored translations; user code samples and identifiers must not be machine-translated at runtime.
