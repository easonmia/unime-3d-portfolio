# My Digital Room — Codex Starter Kit (planning only)

> **中文说明：** 这是直接放进项目仓库的 Codex 项目规则、规划和专项 Skills 包，**不是已实现的网站代码**。建议先让 Codex 执行 `milestones/01-foundation.md`，不要一次性生成整个 3D 站点。

## Start here

1. Copy these files into the **root of a new repository** (or review/merge carefully into an existing one; do not overwrite an existing `AGENTS.md` or existing skills blindly).
2. Keep `docs/references/room-panorama.png` accessible to the coding agent; it is a **visual concept**, not a 3D asset or accurate dimensional drawing.
3. Open the repository in Codex. It will load applicable `AGENTS.md` instructions automatically. Skills in `.agents/skills/` are task-specific; Codex discovers them from their metadata and loads them when relevant.
4. Paste the first task prompt from `PROMPTS.md` into Codex.
5. Inspect the implementation and test results before authorizing the next milestone.

## Where to read

| File | Purpose |
| --- | --- |
| `AGENTS.md` | Short, persistent repository guardrails. |
| `GOALS.md` | Product purpose, audience, definition of success and scope. |
| `PLANS.md` | Roadmap, milestones, decisions and acceptance gates. |
| `PROMPTS.md` | Ready-to-paste Codex task requests. |
| `milestones/*.md` | Focused work contracts for Phase 1. |
| `docs/ARCHITECTURE.md` | Technical boundaries and state ownership. |
| `docs/INTERACTIONS.md` | Scene object IDs, behaviors and UI destinations. |
| `docs/DESIGN_SYSTEM.md` | Design tokens, styling and accessibility. |
| `docs/ASSET_GUIDE.md` | Coordinate system and replaceable 3D assets. |
| `docs/SECURITY.md` | Secure defaults, feature constraints and risks. |
| `.agents/skills/*/SKILL.md` | Repeatable skills for 3D, interaction, visual systems, and verification. |

## What this starter kit does not do

- It does not create a runnable React app yet.
- It does not produce `.glb` models or real weather integration.
- It does not connect pricing inquiries to email or a backend.
- It does not know your personal CV details, actual client pricing, actual room dimensions, or live GitHub repository URL.

## Design intent

Interactive cozy 3D room: open-left hobby gym + Shopify/GitHub bookshelf + office desk/screens and resume tablet + large illuminated project gallery + right dynamic scenic window + Uni cat bed. The **right outdoor gym rack is removed**; the **left hobby extension has no roof**.

## Recommended workflow

- Start with architecture and working simple geometry.
- Put essential information in HTML/React UI accessible without manipulating 3D objects.
- Replace geometry with carefully named GLB assets later.
- Keep React and UI stable when 3D assets change.

*This starter kit was authored from the user's concept and plans, not an inspection of a live repository. Validate and adjust it against the actual repo before execution.*
