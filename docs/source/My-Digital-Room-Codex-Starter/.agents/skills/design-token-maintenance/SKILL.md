---
name: design-token-maintenance
description: Add or modify shared SCSS design tokens, semantic CSS variables, component styles, theme modes, responsive treatments or reusable accessible HTML UI visuals for My Digital Room. Use for shared visual changes that should stay consistent across pages.
---

# Theme and component styling workflow

1. Read relevant `AGENTS.md` and `docs/DESIGN_SYSTEM.md`; inspect current token names and consumers.
2. Identify whether the requested change is global (token) or local (component-specific SCSS Module).
3. Create/modify semantic centralized Sass palette and CSS custom properties; avoid scattering repeated hex colors across modules.
4. Avoid appearance-specific semantic names such as `red1`; use role-based names for primary/action/surface/text states. Handle runtime modes through CSS custom properties.
5. Keep shared component styles scoped and class names descriptive. Do not combine all markup/styles/scripts into one page.
6. Verify mobile width, readable contrast, visible focus, touch targets and reduced motion where relevant.
7. When coordinated with scene ambience, keep Three.js light/material presets in typed environment config rather than coupling WebGL to CSS selector magic.
8. Verify that changing one shared token updates at least two consuming components when applicable; run available checks and summarize actual results.

**Do not:** redesign unrelated page flows or produce a new complete theme without the user's request.
