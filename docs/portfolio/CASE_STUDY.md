# Building an explorable portfolio

## Product problem

Visitors need to understand the creator’s work and reach relevant project details. A spatial room gives the portfolio a distinct identity, while readable routes keep the content available across devices and WebGL capabilities.

## Project context and contribution

Owner-directed, AI-assisted personal project. The owner supplied product intent, spatial constraints, brand direction and repeated visual/behaviour feedback. Codex assisted with implementation, investigation, tests and documentation. ImageGen produced concept images. The source, requirements and review record support explaining these contributions precisely.

This repository demonstrates an implemented frontend prototype. Commercial outcomes, customer conversion rates and production usage metrics have not been measured.

## Architecture decisions

| Decision                                           | Reason                                                                                  | Tradeoff                                                            |
| -------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| React Three Fiber scene with separate HTML content | Preserve a real 3D experience alongside selectable text, links and keyboard interaction | HTML hit regions must remain aligned with camera projection         |
| React Router for case studies and resources        | Shareable content and browser history                                                   | Camera transitions must coordinate with route changes               |
| Typed hotspot action registry                      | Explicit supported destinations and predictable dispatch                                | Each new hotspot needs a registry entry and equivalent content path |
| Replaceable procedural geometry                    | Allow layout iteration before bespoke models are available                              | Current objects have stylised detail                                |
| Demand-driven rendering                            | Avoid unnecessary frames while the room is idle                                         | Every animated change must invalidate subsequent frames             |
| Shared SCSS tokens and English-first copy          | Consistent controls and a clear audience default                                        | New content needs both language variants                            |

## Reproduced interaction defect

On 6 December, entering a project from below could cancel its enlargement. The projected HTML link triggered hover, then an underlying Three.js pointer-out handler cleared the same state.

The fix gives the projected HTML layer ownership of gallery input. `RoomCanvas.tsx` passes an interaction flag to `RoomScene.tsx`, whose mesh input handlers skip gallery events. The ordinary room continues to use its mesh interactions.

Verification used the same lower-to-upper pointer path before and after the change, checked a second project, entered from above, and confirmed return to resting scale. Tests separately check equal resting geometry and clearance during enlargement. The existing suite passed 102 tests across 18 files, along with type checking, lint and build. The pointer-path reproduction is a manual browser check.

## Visual iteration

The project wall originally contained progress/sales filters and an empty future-project frame. Feedback identified overlapping controls and unnecessary placeholder emphasis. Those elements were removed and the remaining row recentered. All three project frames now rest at equal size and enlarge only on hover or keyboard focus.

## Quality and remaining work

Core routes have readable HTML alternatives, document titles and focus handling. Reduced-motion preferences affect animations. The inquiry draft reports its local state truthfully.

The current build emits a large WebGL-chunk warning. Real-device performance, a formal accessibility audit and measured loading budgets remain pending. Public hosting, CI checks on a remote pull request, real CV/contact information, time/weather interpolation and animated Uni modelling are future deliveries.

## Suggested two-minute demonstration

1. Open the room and show orbit, zoom and reset.
2. Approach the wall, hover two frames, open a case study and return.
3. Open the bookshelf and a section’s Preview / README / Notes.
4. Show the mobile toolbar and ordinary browsing alternative.
5. Explain the hover bug, the input ownership fix and the automated checks.

## Suggested project description

> An AI-assisted React and TypeScript portfolio with a real 3D room, animated bookshelf, route-based case studies and readable HTML fallback. The project includes automated interaction and geometry tests, responsive controls and documented debugging decisions.

Use personal responsibility verbs only for work the presenter can demonstrate and explain.
