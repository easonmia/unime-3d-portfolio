# Papillon Garden — first Library entry draft

Prepared 2026-11-05. Content preparation only; not connected to the running website. Follows the existing UNIME Library journey design. Implementation belongs to a scoped slice of Milestone 04.

## Identity

- Resource ID / proposed slug: `papillon-garden`
- Parent project: `unime-nails`
- Category: Sections
- Kind: Shopify campaign section
- Title: Papillon Garden
- English summary: A responsive Shopify campaign section with separate desktop and mobile artwork and a configurable call to action.
- Chinese summary: 支持独立桌面、手机图片和可配置行动按钮的 Shopify 宣传区块。
- Proposed resource route: `/library/papillon-garden`
- Proposed project route: `/projects/unime-nails`

## Preview

Use the existing original desktop/mobile campaign artwork with its original proportions. Label it “Campaign artwork” / “宣传设计图”. Do not present it as a storefront capture or an interactive demo.

The current project already has a reference copy at `docs/designs/unime-library-journey-v1/references/papillon-campaign-artwork.png`. Original asset folder: `/Users/weipeisen/Desktop/Code-代码相关/Unime-nails/idea-系列全集/Papillon Garden/Papillon Garden宣传图/`.

Suggested English alt text: Papillon Garden campaign artwork with translucent butterflies and pale flowers.

When available, add real storefront desktop/mobile captures and a short CTA hover/focus recording as separate media types. Do not invent a live preview URL.

## Guide — concise client-facing copy

English:

Designed for collection launches and visual campaigns. Separate desktop and mobile artwork preserves the composition at different screen sizes. The section supports a configurable call-to-action label and link, optional entrance motion, and reduced-motion preferences.

Chinese:

适用于系列发布和视觉宣传。桌面与手机分别使用适合画幅的素材，并支持配置按钮文字与链接、可选入场动画及减少动态效果偏好。

Implementation guide derives from the existing `usage.md` and `dependencies.md`: install the independent Liquid and CSS files in a Shopify theme, select the paired background/text artwork, then configure the CTA. A standard theme `.visually-hidden` utility is required. No extra JavaScript or package installation is required by this section. Verify the actual Theme Editor label from the schema before publishing the guide; the local usage document uses “Buttons Full Img Second”.

## Source

Local source package:
`/Users/weipeisen/Desktop/Code-代码相关/Unime-nails/uni-horizon-nails-buttons-full-img-second/shopify-section-library/sections/unime-papillon-garden/`

- `source/sections/unime-papillon-garden.liquid`
- `source/assets/unime-papillon-garden.css`
- Supporting documents: `README.md`, `usage.md`, `dependencies.md`, `notes.md`

Use exact source content when implementing Code; never copy code glyphs from the generated design image. Preserve the existing source files. A public source link and publishable excerpt scope remain unconfigured; the earlier GitHub connector request returned 404. This draft does not authorize source publication or modify repository access.

## First implementation acceptance

1. Ordinary Library page and the Sections book show the same real resource record.
2. Activating the book brings it closer, upright, centered and large enough to read; original room transforms and all monitors remain.
3. Resource opens on Preview; Guide and Code are readable HTML. Only configured content/actions are shown.
4. English default and Chinese switching work across the record, metadata and controls. Code and filenames are not translated.
5. Closing returns to the category index and original shelf; direct resource links work without WebGL.
6. Mobile uses a readable single-page layout, with usable touch and keyboard controls and reduced-motion support.
7. UNIME Nails project links to this resource, and “View project” returns to that project. Detailed project claims need supplied evidence.

After this slice is verified, add Cart Drawer under Components and Newsletter Popup using the same content structure. No Blender work, bulk GitHub import, deployment or theme publication is included in this slice.
