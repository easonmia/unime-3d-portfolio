> Historical setup notes. Status statements describe an earlier development stage. See the root README and docs/portfolio for the current release.

# My Digital Room

当前完成 **里程碑 01：前端基础架构**、**里程碑 02：真实三维场景基础** 与 **里程碑 03：物件交互及 HTML 面板**。

首页由独立 Three.js 网格组成，支持受控拖拽旋转、滚轮/双指缩放、点击物件进入近景查看、四个观察预设和回到全景。当前模型是可替换的几何原型，尚非参考图的精细美术成品。真实作品/CV 等内容、连续时间/天气与询价后端尚未实现。

左侧无屋顶运动区、中央书架/工作桌/画廊、右侧露台/猫窝及固定天空塔外景都采用实际几何；运行时没有把参考图当作整个房间，也没有切换天气图片来模拟三维。普通 HTML 页面与导航独立可用。

## 本地启动

使用 Node 22.12+ 或 Node 24+；有 nvm 时可先 `nvm install && nvm use`。

```bash
npm ci
npm run dev
```

打开 `http://127.0.0.1:5173`。本机默认 Node 20.18 低于要求，本次使用已有 Node 24.22.1，未修改系统安装。当前终端可临时使用：

```bash
export PATH="/Users/weipeisen/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH"
npm run dev
```

## 验证与生产预览

```bash
npm run typecheck
npm run lint
npm test
npm run format:check
npm run build
npm run preview
```

生产预览在 `http://127.0.0.1:4173`，仅监听本机。未来部署时，静态主机须把非资源路径重写到 `index.html`；本次没有部署。

## 从哪里修改

| 需求                  | 位置                                                              |
| --------------------- | ----------------------------------------------------------------- |
| 首页文案和入口        | `src/features/home/`                                              |
| 页面信息和路由        | `src/data/pages.ts`、`src/app/App.tsx`                            |
| 顶部导航              | `src/components/navigation/`                                      |
| HTML 配色/间距/字体   | `src/styles/tokens/`、`src/styles/_theme.scss`                    |
| 共享按钮和面板        | `src/components/ui/`                                              |
| 三维 HTML 控件/兼容性 | `src/scene/RoomExperience.tsx`、`SceneBoundary.tsx`、`support.ts` |
| 三维画布、对象工厂    | `src/scene/RoomCanvas.tsx`、`model/`、`objects/`                  |
| 相机                  | `src/scene/camera/`                                               |
| 三维变换、材质和灯光  | `src/scene/config/`、`lighting/`                                  |
| 行为和几何测试        | `src/app/App.test.tsx`、`src/scene/**/*.test.*`                   |

每个 TSX 组件组织自身结构和逻辑，样式独立为 SCSS Modules，公共变量集中维护。场景只负责几何、灯光、相机和选中网格，业务内容仍是可阅读的 HTML。

## 场景控制与替换模型

- 鼠标/单指拖动可完整 360° 环绕，滚轮缩放；右键拖动平移、双指同时缩放与平移。保留上下角度和距离边界；不是第一人称碰撞漫游。
- 聚焦三维区域后，左右方向键旋转，上下键缩放，Home 回到全景；HTML 观察预设也可通过键盘操作。
- 点击物件先平滑靠近并出现空间标题，不立即弹窗。书架的 Components / Sections / Snippets / Docs 为四本独立三维书，支持抽出与封面开合；再次选择从当前状态平滑改选。Escape 先合书，再退出近景；Home/返回全景清除选择。“浏览房间物件”提供等效键盘入口。普通浏览模式仍提供可读面板。
- “普通浏览”释放画布，“重试 3D”重新启用。WebGL2 不可用或渲染失败时仍保留普通导航。
- 在 `src/scene/config/sceneConfig.ts` 的 `modelAssets` 按对象 ID 配置本地 GLB。模型须遵守米制、Y-up、原点约定；缺失时局部回退至几何体。当前没有提供或虚构 GLB。

## 路由与资料

基础路由为 `/`、`/projects`、`/library`、`/resume`、`/about`、`/contact`，未知路径有恢复入口。没有虚构经历、真实项目、价格和链接；没有假简历下载或假表单提交。

- `AGENTS.md`、`.agents/skills/`：已审阅的项目规则与四个本地 skills。
- `PLANS.md`、`milestones/`：阶段范围。
- `docs/需求核对.md`、`docs/ENVIRONMENT_CONTINUITY.md`：已确认要求和固定场景连续变化约束。
- `docs/FOUNDATION_HANDOFF.md`、`docs/SCENE_HANDOFF.md`、`docs/INTERACTIONS_HANDOFF.md`、`docs/SPATIAL_INSPECTION_HANDOFF.md`：实际交付与验证记录。
- `docs/designs/weather-auckland-v2/`：设计参考，不作为首页房间贴图。
- `docs/source/`：原 ZIP 与原样解压资料，保持不变。

下一阶段为里程碑 04，完善内容界面并接入真实资料；里程碑 05再接入天气、连续时间和同步灯光/材质/页面主题。热点注册表、面板和等效 HTML 入口位于 `src/scene/interaction/`。当前有 Three 上游弃用提示和三维懒加载块体积提示，详见交付记录。
