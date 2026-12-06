# Milestone 05 — Dynamic visual environment

## Scope
- Typed continuous time-of-day and independent weather parameters; morning/sunset/night and sunny/cloudy presets act as shortcuts. Follow `docs/ENVIRONMENT_CONTINUITY.md`.
- Preserve one fixed outdoor scene: identical buildings, mountains, plants, transforms and camera across all states. Never swap independently generated landscape pictures or regenerate random scenery.
- Window controls as readable HTML UI. This is visual simulation, not live weather.
- Manual time slider controls continuous day progression, supports keyboard/touch and suspends auto until explicitly resumed; auto mode follows browser local time. Keep weather and orbit control independent.
- Switch transitions should be visually meaningful, modest, interruptible, and respect reduced motion.
- Preserve room readability and controls across presets.
- Coordinate daylight, shadows, sky, artificial/emissive lighting, material wetness and HTML theme. Night gaming lighting transitions gradually; weather changes appearance, not layout or artwork.
- Fast scrubbing retargets from the current displayed state, without queued animations, scene remounts or reload flashes; handle midnight continuously.

## Verification
Changing controls alters actual Three.js lights/background/scene visuals, not only highlighted UI. Auto/manual precedence reliable; tests for continuous mapping, day wrap, independent weather, interruption and manual overrides. Compare stable exterior landmarks across states and verify rapid forward/reverse scrubbing in a real browser. Record device observations, no unsupported smoothness/FPS or live-weather claims.

## Out of scope
Live API and realistic rain/snow effects.
