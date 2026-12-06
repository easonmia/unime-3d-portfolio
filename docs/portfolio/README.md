# Feature and development-stage guide

Reviewed on 6 December 2026. This guide groups current source by capability for employers and maintainers. Each directory contains a README with its purpose, code, visual evidence, verification and next work.

The first repository commit is **79fdb1d0d5a22442d11bfcee04d43a570455e7fe**, tagged **checkpoint/2026-12-06-gallery-hover**. It captures all completed work together. Historical stage-specific code snapshots do not exist in Git before this checkpoint. The source links below refer to the current implementation. Earlier handoff documents and dated designs provide historical context.

| Module                                                                         | Status                        | Review focus                                                                                     |
| ------------------------------------------------------------------------------ | ----------------------------- | ------------------------------------------------------------------------------------------------ |
| [Foundation and routing](01-foundation/README.md)                              | Implemented                   | Create a readable application with direct routes and shared navigation.                          |
| [Procedural 3D room and camera](02-room/README.md)                             | Implemented                   | Build a room from independent meshes with predictable metre-scale placement and camera controls. |
| [Hotspots and animated bookshelf](03-interactions/README.md)                   | Implemented                   | Turn scene objects into usable entry points with keyboard and ordinary HTML equivalents.         |
| [Project gallery and case studies](04-project-gallery/README.md)               | Implemented                   | Show separate projects on a physical wall and open media and case-study content.                 |
| [Shopify section knowledge library](05-shopify-library/README.md)              | Implemented with content gaps | Connect reusable Shopify work to previews, implementation explanations and project context.      |
| [Brand, responsive controls, language and contact](06-brand-contact/README.md) | Implemented with content gaps | Provide a compact branded entry surface and useful hiring/customer journeys.                     |
| [Time, weather and Uni animation](07-environment/README.md)                    | Planned                       | Create continuous ambience while preserving the same exterior geometry and room layout.          |
| [Testing, reliability and performance](08-quality/README.md)                   | Local checks implemented      | Test scope, failure handling and performance limits                                              |

## Supporting evidence

- [Engineering skills and evidence](ENGINEERING_EVIDENCE.md)
- [Case study](CASE_STUDY.md)
- [GitHub publication checklist](GITHUB_RELEASE.md)
- [Asset provenance index](ASSETS.md)

For future deliveries, save one coherent commit per tested change. After the feature is accepted, add a tag and a short release note linking requirements, code, tests, screenshots and known limits. Use Git history for stage snapshots and link source from the stage README.
