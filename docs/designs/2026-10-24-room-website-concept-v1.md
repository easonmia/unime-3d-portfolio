# 三维房间网站设计参考 v1

日期：2026-10-24（Pacific/Auckland）。

## 用户最新要求

- 房间图片只作为三维建模的空间和氛围参考，不把整张图放上网页当成最终房间。
- 原图中的注释不用永久体现；相关功能应在交互时呈现。
- 参考小红书「ai帮我把个人网页变成了3D工作室？！」中可点击家具的个人工作室方向。
- 用户随后要求先生成网站设计图作为参考，期望将来能以三维环绕视角查看。

## 本次交付与边界

使用内置 `imagegen`，以 `docs/references/room-panorama.png` 为布局/氛围参考，生成一张新的桌面网站三维设计图：`2026-10-24-room-website-concept-v1.png`。

已检查：左侧无屋顶运动区、中央书架/工作桌/画廊、右侧无运动架露台与猫窝；移除说明箭头、白色注释框和功能标牌；顶端仅保留简洁导航，底部只有视角控制图示。

这是单视角的位图设计参考，不能拖拽，也不是可加载的三维模型。尚未得到用户对这版外观的确认，不能把图内控制图示当作已实现功能。本轮不更改首页运行代码、不安装三维依赖、不宣称里程碑 02 完成。

后续真实网站应以独立网格建立房间和家具，通过相机实现受控旋转、缩放与回到全景。功能文字属于 HTML 交互层，重要内容仍有普通导航入口。原图与本图都不得作为整个房间的贴图替代品。

没有真实 GLB、实际 Uni 照片和完整项目内容；后续初期可采用可替换的几何体，精细程度不能直接从概念渲染图推定。

## 本次完整生成提示词

```text
Use case: ui-mockup / stylized-concept. Create ONE polished desktop website design concept for 'My Digital Room', centered on a beautifully modeled real-3D miniature creative studio with a draggable orbit-camera look. Use the attached room-panorama ONLY as a composition, furniture and warm atmosphere reference. This must be a newly designed volumetric dollhouse/isometric scene, viewed from a slightly elevated three-quarter front angle, not the same flat interior photograph with a webpage wrapped around it. This is a design reference for a future interactive Three.js website, NOT a claim of a working interactive image.

Format: one clean 16:10 landscape desktop website screenshot. Light warm ivory background, a very restrained thin top navigation bar with exact text 'My Digital Room' at left and 'Projects', 'Library', 'Resume', 'About', 'Contact' at right. No browser chrome. No oversized marketing text, no left text column, no dashboard cards around the scene. The 3D room should occupy about 80% of the entire webpage below the navigation, with generous surrounding breathing room and subtle grounding shadow. The room must visibly have a thick raised floor slab, cutaway front and open top for inspectable depth, physically believable geometry, detailed furniture with chamfered edges, coherent shadows and perspective. Give the impression that one could orbit around this little architectural model.

Preserve this spatial layout: FAR LEFT an OPEN-AIR roofless hobby/gym extension with a black power rack, bench, dumbbells, ONE basketball and ONE volleyball; no car. Center-left a tall oak bookshelf dividing hobbies from workspace, with books, plants and tasteful decorative objects. CENTER cozy natural-oak working studio, large clean framed project gallery on back wall showing small graphic project thumbnail artworks only, absolutely no text annotations or instructions. Wooden desk with separate left small monitor, central large welcome monitor, right coding monitor and a separate resume tablet; all screen visuals are subtle abstract graphics, no large written copy. Detailed ergonomic chair, keyboard, desk lamp, mug and speaker. Cream woven rug and green plants. RIGHT large framed glass window and a small scenic terrace with plants; no gym rack or exercise equipment anywhere on the right. Lower-right a gray cat curled up in a plush round cat bed. Central room can have a thin rear ceiling beam/cornice to suggest architecture, but do not obscure the interior and DO NOT cover the left gym with any roof.

Visual style: professional premium Blender/Cycles-style 3D web portfolio diorama, realistic but gently stylized and warm, tactile pale oak, cream plaster, muted forest green, restrained terracotta details, soft golden-hour light from the right, excellent ambient occlusion, softly rounded geometry. Beautifully composed and legible at webpage scale, not cluttered and not a flat illustrated poster. Fully modeled dimensional objects with inspectable side surfaces. Not pixel art, not cartoon plastic, not dark gaming RGB.

All the arrow labels, Shopify Library sign cards, Project Showcase explanatory text, weather panel, UX notes, white bubbles and floating annotation boxes from the reference MUST BE REMOVED. Their functions will appear only after interacting with real objects in the implemented site. No floating text above furniture, no permanent hover labels, no hotspots plastered all over the model. At the bottom center of the webpage, outside the room, show only three small understated icon controls for rotate/reset/expand. No fake pointer, no tooltip, no speech bubble. One single website view, not a collage or contact sheet, no watermark.
```

图中额外篮球属于生成细节，实际数量以用户后续设计意见和场景配置为准；提示词中的单球数量并非用户额外提出的硬性条件。
