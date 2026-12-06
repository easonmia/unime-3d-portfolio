# Interactive room matrix

The white annotations in the reference are **design intent for click/focus behaviors**, not a requirement to show all labels permanently. In the live product, default scene presentation is relatively clean; show unobtrusive prompts on hover/focus and clear HTML alternatives.

| Stable object ID | Zone / asset | Default click / tap | Accessible HTML fallback | Phase 1 expected result |
|---|---|---|---|---|
| `project-wall` | Rear framed project gallery | Focus camera + open projects browser | `/projects` | Working preview list |
| `project-card` | Child gallery tiles; typed project ID | Open `/projects/:slug` | Project cards under `/projects` | Sample items |
| `bookshelf` | Left room divider | Open library categories | `/library` | Category browsing |
| `github-section` | Bottom of shelf | Open curated repo links | `/library` GitHub tab | Safe placeholder links until supplied |
| `screen-pricing` | Desk far-left monitor | Open website quote form | `/contact` or `/quote` | Demo form; no backend submission |
| `screen-welcome` | Main Mac monitor | Open intro/About | `/about` | Real UI scaffold |
| `screen-developer` | Coding monitor | Skills / developer approach | `/about#skills` or dedicated route | Sample skills layout |
| `tablet-resume` | Desktop tablet | Read/Download CV | `/resume` | Clearly labeled placeholder PDF path |
| `window-environment` | Right glass/window UI | Open environment controls | Accessible controls button | Basic presets |
| `uni-cat` | Lower-right bed | Open Uni small profile panel | About > Personal | Placeholder cat info; no fabricated details |
| `gym-rack` | Roofless left gym | Open fitness hobby info | About > Hobbies | Basic panel |
| `basketball` | Left gym ball storage | Open basketball hobby info | About > Hobbies | Basic panel |
| `volleyball` | Left gym ball storage | Open volleyball hobby info | About > Hobbies | Basic panel |

## Interaction state contract
```ts
type HotspotAction =
  | { type: 'navigate'; path: string }
  | { type: 'open-panel'; panel: 'projects'|'library'|'pricing'|'resume'|'skills'|'hobbies'|'uni'|'environment' }
  | { type: 'focus-camera'; presetId: string }
  | { type: 'select-project'; slug: string }
  | { type: 'select-environment'; presetId: string };
```
The final type should be adapted to implemented routing. Guard `navigate` destinations using known internal routes and validate external links against safe protocols. Action records are data, not code.

## Per-object interaction behavior
- **Idle:** scene remains clean; available interactions discoverable through prominent CTA/navigation and optional subtle hotspot indicators.
- **Hover/focus:** clear cursor/focus styling, brief label, no essential information only on hover.
- **Activation:** choose configured camera focus (when useful) and open HTML UI; accessible button activation triggers same handler.
- **Dismiss:** close via visible control or Escape for dialogs where appropriate, restore focus, and return camera to a sensible position.
- **Rapid retarget:** cancel/replace camera movement, avoid queued animations.
- **Unavailable feature:** disabled with explanation, never fake completed action.

## User journeys to test
1. Recruiter: open homepage → Resume using nav (without WebGL) → navigate Projects → direct refresh.
2. Customer: focus pricing screen → open form → submit while backend absent → see honest demo/no-send state.
3. Developer: open Bookshelf → Sections tab → inspect sample entry → follow real GitHub link only if configured.
4. Visual visitor: enter room → focus Uni → close → focus wall → reset camera.
5. Mobile user: navigate to all core content by touch without hover.
