# Brand, responsive controls, language and contact

**Status** — Implemented with content gaps, reviewed 6 December 2026.

Provide a compact branded entry surface and useful hiring/customer journeys.

## Functionality

- Unime Website Studio / Eason’s Room identity.
- Glass toolbar, collapsible destination chips and contact/project shortcuts.
- English default and stored language preference.
- Hiring and client contact paths; prepare and copy a local inquiry brief.

## Current stage code

- [src/data/siteBrand.ts](../../../src/data/siteBrand.ts)
- [src/components/navigation/RoomMark.tsx](../../../src/components/navigation/RoomMark.tsx)
- [src/features/home/HomeRoomControls.tsx](../../../src/features/home/HomeRoomControls.tsx)
- [src/features/home/HomeRoomControls.module.scss](../../../src/features/home/HomeRoomControls.module.scss)
- [src/i18n/LanguageProvider.tsx](../../../src/i18n/LanguageProvider.tsx)
- [src/features/contact/ContactPage.tsx](../../../src/features/contact/ContactPage.tsx)
- [src/features/contact/QuoteDraft.tsx](../../../src/features/contact/QuoteDraft.tsx)

Snapshot `79fdb1d` contains this source together with the other implemented stages. These links describe current code, with historical stage reconstruction pending separate evidence.

## Design and runtime evidence

- [docs/portfolio/images/room-mobile.jpg](../../../docs/portfolio/images/room-mobile.jpg)
- [docs/designs/home-glass-header-toolbar-collapse.png](../../../docs/designs/home-glass-header-toolbar-collapse.png)
- [docs/designs/contact-two-paths-v1.png](../../../docs/designs/contact-two-paths-v1.png)

Images under `docs/designs` are concepts or earlier iterations. `docs/portfolio/images` contains current runtime captures. Historical verification captures retain their earlier UI and names.

## Verification

- [src/app/Language.test.tsx](../../../src/app/Language.test.tsx)
- [src/app/App.test.tsx](../../../src/app/App.test.tsx)

Implemented modules are covered by the repository checks documented in the root README. Automated tests and real-browser checks provide different evidence.

## Interview discussion

Explain responsive hierarchy, semantic controls, reduced motion and truthful form states.

## Remaining work

Supply CV and contact details, verify personal-device navigation and add a validated backend if requested.
