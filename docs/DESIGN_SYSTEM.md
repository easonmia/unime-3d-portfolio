# Design system and UI styling contract

## Look & feel
Warm ivory/cream/beige natural-wood creative studio, restrained terracotta accent, muted bronze/charcoal text, golden-hour light. The visual concept is a reference, not a demand for pixel-perfect imitation. The UI needs to remain readable atop the scene.

## Shared semantic tokens
- `src/styles/tokens/_colors.scss` — Sass source palette and semantic mappings.
- `src/styles/tokens/_spacing.scss` — spacing scale.
- `src/styles/tokens/_typography.scss` — type scale and font families.
- `src/styles/tokens/_motion.scss` — animation durations/easings.
- `src/styles/tokens/_radius.scss` — rounding.
- `src/styles/_theme.scss` — maps design tokens into runtime CSS custom properties, with alternate mode overrides.
- Component SCSS Modules consume `var(--color-...)`, `var(--space-...)` etc. No duplicated hex constants in component styles.

Example (illustrative, not yet implemented):
```scss
// _colors.scss
$primary: #b97755;
$surface: #f6efe5;
$text: #292524;

// _theme.scss
@use './tokens/colors' as colors;
:root {
  --color-primary: #{colors.$primary};
  --color-surface: #{colors.$surface};
  --color-text: #{colors.$text};
}
```
SCSS variables are compiled at build time; CSS custom properties support runtime theme changes. Scene **lighting/material colors** should be controlled by separate typed environment configuration, even when coordinated visually with HTML tokens.

## Layout & readability
- Project detail / CV / forms are HTML components; no body text baked into model textures.
- Persistent normal navigation (Projects, Resume, Library, About, Contact) in addition to 3D.
- Clean room view; annotations become contextual prompts, not permanently cluttered labels.
- Contrast, keyboard focus, logical heading structure, reduced motion, and touch interaction should be designed from the start.
- Interactions must not be hover-only; support click, keyboard activation and tap.

## Motion
- Camera movements smooth but interruptible.
- UI overlays should be short and purposeful; focus must remain predictable.
- Respect `prefers-reduced-motion` by minimizing non-essential camera/UI animation.
- Do not place arbitrary transition durations in individual components; use motion tokens.

## Responsive rule
- Desktop: full scene + UI layers.
- Tablet: reduced interactions and touch-friendly targets.
- Mobile: optimized/optional scene, full semantic UI navigation guaranteed even without WebGL.

## Future information architecture
Core routes: `/`, `/projects`, `/projects/:slug`, `/library`, `/resume`, `/about`, `/contact`. Adapt `/quote` only if needed; route names should remain stable and shareable.
