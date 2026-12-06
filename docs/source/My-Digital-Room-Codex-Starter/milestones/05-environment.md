# Milestone 05 — Dynamic visual environment

## Scope
- Typed lighting/sky/background preset config with morning, sunset, night, sunny, cloudy.
- Window controls as readable HTML UI. This is visual simulation, not live weather.
- Manual mode controls exact current visual preset; auto mode updates based on browser's local time.
- Switch transitions should be visually meaningful, modest, interruptible, and respect reduced motion.
- Preserve room readability and controls across presets.

## Verification
Changing controls alters actual Three.js lights/background/scene visuals, not only highlighted UI. Auto/manual precedence reliable; tests for preset mapping and manual overrides; no nonexistent live weather claims.

## Out of scope
Live API and realistic rain/snow effects.
