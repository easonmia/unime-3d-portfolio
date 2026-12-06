# 里程碑 02：真实三维场景交付

完成日期：2026-10-25（Pacific/Auckland）。按用户认可的房间与奥克兰外景参考，完成真实场景基础，没有把参考位图作为房间。

## 已交付与文件

- `src/scene/objects/`：真实网格构成地台/木板、墙体/画廊、书架/书本、三台显示器/平板/桌椅、左侧无屋顶运动区与两种球、右侧玻璃露台/植物、猫与猫床，以及固定城市/Sky Tower。
- `model/kit.ts`、`createRoomModel.ts`：共享几何/材质、稳定对象组装和资源释放。相机变化不重新生成空间；没有随机更换城市。
- `config/`、`lighting/`：变换、对象 ID、可选 GLB、色板和初始灯光集中管理；命名材质和参数供后续环境连续更新。
- `camera/`：受控旋转/缩放、观察预设、复位、可中断命令；键盘左右旋转、上下缩放、Home 全景。
- `RoomCanvas.tsx`、`RoomScene.tsx`：需求渲染画布和几何挂载；当前点击只用于相机靠近，不是完整内容热点。
- `RoomExperience.tsx` 与独立 SCSS：HTML 控件。`SceneBoundary.tsx`、`ModelSlot.tsx`、`support.ts`：WebGL2 探测、错误/上下文丢失隔离、普通浏览与可选 GLB 回退。
- `src/features/home/`：真实场景主区域，旧 ScenePlaceholder 组件已删除；原始参考资产保留，其他内容路由保留。
- package/lockfile：Three 0.186.1、Fiber 9.8.2、Drei 10.7.9、Three 类型 0.186.0，直接版本锁定。

## 实际验证

使用现有 Node 24.22.1，未改系统 Node。最终检查以临时 PATH 指向该 runtime：

```bash
export PATH="/Users/weipeisen/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH"
npm run typecheck
npm run lint
npm test
npm run format:check
npm run build
```

- 基础 14 测试先通过；新兼容性/几何契约先观察失败，再实现。最终 5 个测试文件、34 项测试通过；类型、ESLint、格式及构建退出码 0。
- 几何测试使用真实 Mesh/BufferGeometry/Raycaster，验证独立网格、左右布局及屏幕/后方画廊不同深度。
- 新鲜审阅发现快速切换调用 stop 跳旧终点、resize 重放旧动作；新增 3 个真实 camera-controls 回归，先失败再通过。当前从显示状态重定向，动作按 sequence 只执行一次。悬停提示也改为最近命中的物件。
- 浏览器实际检查全景/工作室、原生拖动后的遮挡变化、键盘控制、全景复位及普通浏览/重试。`verification/scene/` 保存过程图；部分过程截图含相机过渡/焦点，不是美术成品。
- 390×844 视口：scrollWidth=390，Canvas 为 350×390；预设可用。不是实际手机或触屏硬件测试。
- 临时配置不存在的 GLB：加载错误被局部捕获，Canvas/页面保留。测试路径已恢复为空 modelAssets。WebGL 缺失和渲染错误由测试覆盖；未声称完成真实 GPU 故障设备矩阵测试。
- 本地生产预览 4173：首页有 1 个 Canvas、main img 数为 0；几何不是图片贴图。安装时 npm audit 报告 299 个包、0 已知漏洞，非安全认证。

## 边界与后续

- 当前是可替换几何原型，与高质量设计渲染图存在明显美术差距。精细 GLB/纹理、真实 Uni 形象、植被细化待后续；没有虚构模型资产。
- 天空塔/CBD/海港是稳定构图示意，非住宅视点测绘。后续天气必须沿用固定对象，遵循 ENVIRONMENT_CONTINUITY，不切换独立生成的风景图。
- 没有完整内容面板、真实 CV/表单、时间天气滑条或实时天气。下一步为里程碑 03；连续环境在里程碑 05。
- 相机有角度/距离边界，防翻转与极端缩放；不是无约束第一人称或完整几何碰撞系统。
- Three 上游有 Clock 弃用提示；测试依赖导入有 Three CJS 弃用提示。未修改/屏蔽第三方包提示。
- 三维懒加载块约 1.02 MB（gzip 273 KB），触发体积提示；主页面约 274 KB（gzip 88 KB）。未测设备帧率，不宣称所有设备性能达标；静止时使用需求渲染减少工作量。
- 仓库无提交历史，继续在 codex/foundation；未改 main、提交、推送、PR 或发布。

## 2026-10-25 布局调整

- 按用户反馈将书架由 `[-2.45, 0, -0.75]` 移至 `[-3.05, 0, -1.95]`，左移并靠后，让出展示墙；同时避开运动架横杆。
- `config/sceneConfig.ts` 新增集中式 `deskLayout`；`objects/Desk.ts` 按配置把桌面向左延长至 4.65 米，右端保持原坐标，左支撑随左端移动。默认视角下桌面左端略超出展示墙。
- `model.test.ts` 新增全景/工作室射线遮挡回归和桌面边界回归；旧布局先出现 3 项失败，新布局通过。最终共 37 项测试通过；ESLint、格式检查及含 TypeScript 检查的生产构建通过。构建仍有前述三维包体积提示。
- 浏览器核对默认全景，截图为 `verification/scene/layout-adjusted.png`。当前仍是可操作的真实三维几何原型；后续美术优化继续参考 `designs/weather-auckland-v2/` 已认可的四张图，固定同一套外景，仅连续改变光照与天气状态。
- 此次只调整里程碑 02 布局；里程碑 03 交互面板、里程碑 05 时间与天气仍待实现。

### 龙门架与书架分离

- 用户再次反馈全景中龙门架与书架重叠：`sceneConfig.ts` 将运动区整体由 X=-4.1 移至 -5.1，架体、长凳、地垫及配件一同移动，留出与书架之间的空隙。
- `RoomShell.ts` 使用集中式 `platformLayout` 延展地台左边缘，支撑左移的运动区；`cameraPresets.ts` 同步运动区观察中心，并为变宽后的场景重新居中、稍微拉远全景，防止裁掉左侧。
- 实际验证：最终 `npm test` 37/37 通过；`npm run build`（含类型检查）成功。此前同轮 `npm run lint` 与 `npm run format:check` 通过；构建仍有既有三维包体积提示。浏览器核对全景分离和运动区预设，截图为 `verification/scene/gym-shifted-left.png`。
