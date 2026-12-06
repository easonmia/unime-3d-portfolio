# Product goals and scope

## Product statement
**My Digital Room** is an immersive, interactive 3D personal portfolio and creative studio. It represents a frontend/Shopify developer's work, makes hiring and client inquiries easy, and offers optional hobby/pet interactions. The 3D room is the delightful front door; useful content must not be locked inside 3D.

## Audience and primary journeys
1. **Recruiter / hiring manager:** land > see quick intro > inspect featured projects/technical skills > open accessible CV > download authentic PDF if supplied > contact.
2. **Website client:** land > preview services and proof > select left desk pricing monitor or CTA > complete validated website inquiry (backend only when approved) > receive a truthful result.
3. **Developer / collaborator:** land > inspect bookshelf > filter Shopify sections/components/snippets/docs > visit safe GitHub links.

## Key design direction
- Warm natural wood, cream/ivory, golden-hour soft light, premium but approachable.
- Panoramic three-dimensional cutaway room with controllable camera.
- Left: roofless hobby gym; center-left: vertical Shopify/GitHub shelf; center: showcase wall and creator workstation; right: large scenic window and Uni cat bed.
- Clean project wall in normal view; explanatory arrows/UX notes in the concept image are **not** required as permanent UI.
- Responsive UI works even if WebGL fails.

## Core functional areas
- Interactive **Project Showcase** behind desk, with data-driven project cards and HTML case studies.
- **Shopify Library** bookshelf (Components, Sections, Snippets, Docs, GitHub).
- **Desk:** left screen Ask Price, center Mac welcome/About, right screen developer skills, tablet resume.
- **Environment:** configurable scene ambience & time of day; simulation until a real weather source is added.
- **Hobbies:** rack/gym, basketball, volleyball; no left roof, no right outdoor rack, no car.
- **Uni:** own interactive cat/cat-bed object; detailed rigging deferred.

## First-phase definition of done
A real rendered 3D room with recognizable spatial layout, scene configuration, basic hotspot events, controlled camera behavior, HTML navigation and panel primitives, baseline themed SCSS architecture, accessible fallback, minimal environment presets, tests and docs. Placeholder geometry is acceptable and explicitly preferred before producing complex models.

## Non-goals for Phase 1
- No final photorealistic GLB models or realistic cat skeletal animation.
- No live weather API, complex snow/rain particles or real sun ephemeris.
- No payment integration; no falsely successful inquiry submission.
- No real CV facts, client cases, prices, credentials or GitHub endpoints invented.
- No car in gym; no right-side gym equipment outdoors.
- No full open-world first-person walk controls or complex physics.

## Product quality measures (targets, not claimed achievements)
- All core content is accessible by a normal HTML navigation path.
- Direct project/library/resume routes work on refresh.
- Clicking any hotspot never invokes arbitrary code from data.
- No unhandled application failure when a `.glb` file is missing.
- Replacing scene models does not require rewriting CV, Projects or pricing UI.
- Tokens change repeated colors in a single place.
- Scene supports reduced motion and reasonable mobile fallback.
