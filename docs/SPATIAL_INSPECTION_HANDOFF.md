# 空间内查看与书架交互（里程碑 03 修订）

2026-10-25。根据用户提供的三个参考截图和“不是单纯点击跳出弹窗卡片”的修正，替换 WebGL 的首层交互方式。保持之前确认的地台、左移龙门架、书架和加长书桌位置，以及固定外景。

## 行为与文件

- `RoomExperience.tsx`、`interaction/useRoomInteraction.ts`：点击物件先进入近景，保留三维场景；不立即打开 modal。空间状态、选书状态和页面 URL 分开；快捷入口也进入相同近景，并在尺寸更新后将视口平滑滚入可见区域。
- `interaction/RoomInspection.tsx` + 独立 SCSS：空间标题、返回全景、四本分类书入口、当前分类说明与正常路由链接。顶部标题和说明是 HTML，未烘焙到网格里。
- `config/libraryBooks.ts`、`objects/LibraryVolumes.ts`、`Bookshelf.ts`：四本真实书体、书页块和独立封面铰链。分类名为 Components / Sections / Snippets / Docs，不是虚构的真实资源。原其他书本与布局保留；中层植物移至上层空位，避免挡住 Docs。
- `interaction/bookAnimation.ts`、`RoomScene.tsx`、`RoomCanvas.tsx`：悬停轻微前移；选择后书体抽出，封面开合。动画从当前显示值阻尼转向，改选时旧书自动放回；静止后停止额外帧请求。减弱动画模式直接到位。
- `camera/CameraController.tsx`：取消水平角度限制，完整环绕；最小观察距离由 3.5 降为 0.8，右键平移/双指缩放与平移。保留有限远近与极角边界；没有新增第一人称或完整碰撞系统。
- `camera/cameraPresets.ts`、`cameraCommands.ts`：书架/书本/展示墙/桌面/Uni 分别聚焦，沿用可中断相机控制；设置新目标后归一化累加角，避免多次环绕后反向退绕几圈。
- `interaction/hotspots.ts`、`HotspotNavigation.tsx`：新增四个稳定书本 ID；真实书体和封面命中最近祖先。WebGL 快捷按钮不再宣告会打开 dialog，普通 HTML 模式仍保留可读面板。
- `spatialInspection.test.tsx`、`bookGeometry.test.ts`、`bookAnimation.test.ts`、`RoomInspection.test.tsx` 和 `cameraCommands.test.ts`：空间优先、实体/动画、选书/路由、复位与完整环绕后的平滑聚焦回归。
- README、ARCHITECTURE、INTERACTIONS、PLANS 和本记录更新以当前用户要求为准；原始 starter/source 未改。

## 实际检查

运行于现有 Node 24.22.1，未新增依赖：`npm test`、`npm run lint`、`npm run build`（含 TypeScript）、`npm run format:check`。

- 最终 11 个测试文件、67 项通过；lint、构建、格式检查通过。
- 新空间流程与模型先观察失败，再实现。多次绕圈回归先观察累计退绕 24.67 rad，再修正，既有快速 retarget/resize 回归也保持通过。
- 浏览器：直接点击实际 3D 书体，Components 被抽出/打开；open dialog 数为 0。真实抽出和开合通过截图与网格数值测试双重核对。
- 浏览器连续转动 20 次（累计请求 4 rad）绕至房间后方，证实已越过旧水平限制；可复位。完整多圈近路聚焦由真实 camera-controls 测试覆盖。
- 390×844：scrollWidth=390，空间视口 350×720，自动滚入可见区域；分类按钮可用。Escape 第一次合书并回书架、第二次退出并恢复视口焦点。未测真实触屏硬件。
- 普通 HTML/WebGL 缺失等价入口继续由既有组件测试覆盖；不宣称本轮重测所有 GPU 错误设备。
- 独立只读审阅未发现阻断问题；追加审阅确认 setLookAt 后 normalizeRotations 的顺序正确。
- 浏览器截图位于 `verification/spatial-inspection/`，包含近景、展开书本、手机视图和后方环绕过程图。过程图可能包含焦点或部分页面滚动状态，不是独立美术设计图。

## 边界

当前书本效果是“抽出与封面开合”，还没有逐页翻页动画、真实封面/资源文件。其他物件已改成专属近景与标题/正常内容入口；尚未为每个物件制作专属动画或完整内部交互。真实项目、简历和资源内容仍待提供；天气、时间与精细材质继续属于后续阶段。

绕至背后会看到房间背板和未细化区域；模型仍是几何原型。自由平移不提供穿墙/地面碰撞防护。现有 Three 弃用提示与约 1.03 MB 三维懒加载块体积提示仍存在；未做全设备性能认证。本次未提交、推送或发布到公网。
