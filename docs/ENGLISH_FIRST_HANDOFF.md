# English-first interface — 2026-11-03

Milestone 04 partial delivery: existing interface content now defaults to English. The persistent header EN / 中文 button switches between English and Simplified Chinese, outside the mobile navigation. Explicit choices persist locally; unknown preferences default to English. Storage failures do not prevent switching.

## Files and responsibilities

- `src/i18n/english.ts`: centralized authored English translations for the current Chinese source copy. Add a corresponding entry whenever changing or adding Chinese source copy. Brand names, route IDs and code samples stay unchanged. This is not automatic translation of future resource content.
- `src/i18n/language.ts`: locale type, guarded lookup, preference reader, context and consumer hook.
- `src/i18n/LanguageProvider.tsx`: application-wide preference state and document language/description updates.
- `src/components/navigation/LanguageToggle.tsx` and its SCSS Module: accessible persistent language button using existing tokens.
- `src/app/App.tsx`, `AppShell.tsx`, `RouteEffects.tsx`: one provider, translated shell/footer, localized titles without navigation or focus reset on language changes.
- `src/components/navigation/Header.tsx` and SCSS Module: translated menu/links, visible language control and responsive spacing.
- `src/features/home/HomePage.tsx` and SCSS Module, `src/features/pages/PlaceholderPage.tsx`, `NotFoundPage.tsx`: translated current content; prevent repeated English subtitles; allow longer English actions to wrap.
- `src/scene/RoomExperience.tsx` and SCSS Module, `src/scene/interaction/HotspotNavigation.tsx`, `RoomInspection.tsx`, `RoomPanel.tsx`: translate scene controls, accessible labels, category descriptions and fallback panels at the render boundary. Camera, mesh and action IDs are unchanged.
- `index.html`: English initial language, description and no-script message.
- `src/app/Language.test.tsx`, `src/i18n/translations.test.ts`: default, switching, persistence, blocked/invalid storage, active panel preservation and current content translation coverage. Existing `App.test.tsx`, `RoomInteraction.test.tsx`, `RoomInspection.test.tsx` now expect English.
- `docs/superpowers/plans/2026-11-03-english-default.md`: scoped implementation plan.

## Validation actually executed

- New language tests first failed against the original Chinese-only app (4 failures), then passed after implementation.
- `npm run typecheck`: passed.
- `npm run lint`: passed.
- `npm test`: 73 tests across 13 files passed.
- `npm run format:check`: passed.
- `npm run build`: passed (includes TypeScript build).
- Browser: first English view; Chinese toggle; refresh retained Chinese; returning to English; Sections stayed selected with one canvas while language changed; Library route, content and title updated in both languages. Final browser restored to English home.
- Responsive browser checks: 320px and 1440px widths had no horizontal page overflow; language button remained visible. Temporary viewport override reset after checks. These are browser viewport checks, not real-phone multi-touch verification.
- Screenshots are in `docs/verification/english-default/`; `04-mobile-320.png` and `05-desktop-english.png` show the final responsive header. Earlier screenshots record intermediate flow states.

## Remaining scope and limitations

Milestone 04 is not complete: real projects, resource entries, resume and contact details remain missing. English translations have been authored for current UI and placeholders only; new content needs its own translation. Blender is not connected and no model, material, geometry or layout refinement was performed. No dependencies, deployment, Git upload or backend changes.

Existing Three.js CommonJS deprecation and the large 3D chunk warning remain. No performance or accessibility certification is implied.
