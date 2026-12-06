# Unime Nail — project detail content draft

Prepared 2026-11-07. English-first copy with Chinese review notes. This document records the approved project-gallery content direction. The implemented project record is now in `src/data/projects/unimeNail.ts`: `unime-nail`, `/projects/unime-nail`. See [gallery handoff](../PROJECT_GALLERY_HANDOFF.md) for the current implementation and evidence.

## 1. First screen — English copy

**Project title**

Unime Nail

**One-line introduction**

Shopify storefront design and reusable shopping interactions.

**Overview**

Unime Nail brings campaign presentation, newsletter sign-ups and cart interactions into one Shopify project. Its Section Library documents how individual sections and components address specific storefront needs.

**Purpose**

Present collections with a distinctive visual identity, offer a clear path to subscribe, and let customers explore products and review their cart while retaining their browsing context.

**Who it is for**

A nail brand presenting its collections and developing its online shopping experience.

**Core areas**

- Campaign presentation across desktop and mobile.
- Newsletter invitations with a lighter return entry after dismissal.
- Browsable image and video collections.
- Cart review and product-option selection within the storefront.

**Labels and actions**

- Category: Shopify / E-commerce.
- Progress: owner confirmation needed; do not label completed or launched yet.
- Sales availability: owner confirmation needed; do not show a purchase action yet.
- Media selectors: Video / Website / Gallery, only when matching media exists.
- Related resources: Explore related sections.
- Website: Project website — coming soon, until the owner supplies a public URL.
- Collaboration action: Discuss a similar project, only activate once a working contact destination is configured.

中文核对：这是围绕美甲品牌店面开展的同一个 Shopify 项目。宣传区块、订阅邀请、媒体展示和购物抽屉属于它的不同部分，不作为四个独立项目。上面的用途属于设计目标，不表示已经证明销售、转化率或订阅量提升。

## 2. Problem → approach → evidence

| Area | Need / problem | Approach | Current evidence and limits |
|---|---|---|---|
| Papillon Garden | Wide campaign artwork needs an intentional mobile composition and a usable collection entry. | Separate desktop/mobile artwork layers; configurable HTML CTA; decorative motion with reduced-motion handling. | Original desktop/mobile campaign artwork exists. Final storefront captures and an interaction recording are pending. |
| Newsletter Popup | Visitors may prefer to browse before subscribing and need a way to return to the invitation. | Configurable popup, followed by a floating teaser after dismissal; native Shopify customer form. | Local desktop/mobile previews exist. Live-theme integration and recording need review. Discount validity and welcome emails depend on configured Shopify services. |
| Arc Drag Media Carousel | Multiple media items need a clear active item and a more layered browsing rhythm. | Dragging, previous/next controls, optional autoplay and image/video support. | Described in the existing source-reviewed Library record. Screenshot, recording and complete keyboard/touch review are pending. |
| Cart Drawer | Customers need to review their cart and choose product options without losing page context. | Quantity/removal controls, shipping-threshold progress, recommendations and a product-option drawer. | Local fixture previews exist. Final real-theme cart and drawer-handoff checks remain to be reviewed. |

## 3. Deeper detail — English copy

**Features**

The project is organised around separate storefront needs. Campaign sections focus on presentation, the newsletter flow supports subscriber entry, and the cart component handles shopping actions. The related Library entries explain the purpose, behavior and design decisions of each part.

**Process & notes**

Desktop and mobile layouts are documented separately where their compositions differ. Preview labels distinguish campaign artwork from local implementation captures. Real-theme recordings will be added as they become available.

**My contribution — to complete before publishing**

Owner to specify which parts they personally led or completed: visual direction, interface design, Shopify theme development, interaction development, content, testing and/or project management. Distinguish existing theme functionality and collaborators' work where applicable. Do not publish a fabricated role or imply every part was built from scratch.

**Results & current progress — to complete before publishing**

Record what is implemented, what has been reviewed in the actual theme, and what remains in development. Use demonstrations and screenshots as evidence. Only add business metrics, dates, testimonials or launch claims when actual supporting information is supplied.

中文核对：建议正文先讲需求和解决方式，再讲自己的职责与进度。代码、安装 Guide 不作为客户详情页内容。技术细节可留在相关 Library / GitHub 链接中。

## 4. Media inventory and intended behavior

| Media | Available now | What to add |
|---|---|---|
| Campaign artwork | `public/media/library/papillon-desktop.png`, `papillon-mobile.png` | Actual desktop/mobile storefront captures; artwork alone is not a website recording. |
| Newsletter preview | `public/media/library/newsletter-desktop.png`, `newsletter-mobile.png` | Actual popup → dismiss → teaser → reopen recording. |
| Cart preview | `public/media/library/cart-drawer-desktop.png`, `cart-drawer-mobile.png` | Actual quantity change, removal, recommendations and product-option selection recording. |
| Carousel preview | No supplied image in the current Library record. | Drag, previous/next and mobile demonstration. |
| Project walkthrough video | Not supplied. | One concise walkthrough of the project and its important interactions, with captions/poster image. |
| Project website/demo page | No configured public URL. | Owner-supplied public website or purpose-made demo page URL. |

Use the available screenshots/artwork as the initial Gallery view. Do not leave a functioning-looking play button over a still image when no video exists. When a video is supplied, offer user-controlled playback and captions; avoid autoplay with sound. For a website demo, use an approved embeddable page or open the site in a new tab. Keep ordinary project navigation available outside the 3D scene.

## 5. Related resources

All belong to **Unime Nail**:

- Papillon Garden — `/library/papillon-garden`.
- Newsletter Popup — `/library/newsletter-popup`.
- Arc Drag Media Carousel — `/library/arc-drag-media-carousel`.
- Cart Drawer — `/library/cart-drawer`.
- Repository entry — `https://github.com/easonmia/Shopify-Project` (configured entry point; not a claim of verified public access or automatic synchronization).

## 6. Reusable content structure for later projects

Keep each project's name/ID, summary, purpose, audience, contribution, features, progress, sales availability, media, results and related links together as a replaceable content record. Covers and media should be replaceable without rebuilding room geometry. Preserve existing resource URLs when updating a cover or description.

Progress and sales availability are independent: a completed project may also be available for sale. Missing owner information should not be converted into a public claim.

For a project or product offered for sale, also prepare its deliverables, supported platform/version, licence scope, price/currency, installation/customisation options and support/update terms. Do not imply that purchasing a reusable component includes ownership of the whole storefront. These sales details are currently unconfirmed for Unime Nail.

## 7. Owner input needed

1. Current stage: in development, completed, launched, or ongoing maintenance? Which parts remain unfinished?
2. Your contribution: what did you personally design/develop, and what was inherited or collaborative?
3. Media and links: provide existing recordings, final screenshots and the public website/demo URL when ready.
4. Sales intent: case study only, reusable parts for sale, or custom development enquiries? Supply commercial details only if applicable.

The first two answers are enough to complete the main copy. Existing media can support an initial screenshot-based presentation while video and public links are prepared later.
