# 里程碑 03：房间物件与 HTML 面板

2026-10-25，Pacific/Auckland。本次只完成热点交互，保留已确认的书架、加长桌面和左移运动区布局。

## 完成范围与修改文件

- `src/scene/interaction/hotspots.ts`：11 个稳定物件 ID，9 种内容面板，类型化 open-panel/navigate 动作和固定内部路由白名单。基础页面内容复用 pages.ts，未知动作、原型键、任意外链和代码动作拒绝执行。
- `pickHotspot.ts`：从实际命中网格向上查最近注册物件；三台显示器、平板和球独立识别，原 monitor-welcome 名称保留为显式别名。球接缝也返回相应球 ID。
- `useRoomInteraction.ts`：临时面板与现有相机控制衔接，关闭回到全景；页面内容仍由 URL 决定。
- `RoomPanel.tsx` 和独立 SCSS：原生 dialog/portal、标题焦点、背景模态隔离、Escape/可见关闭、恢复来源焦点、阻止背景滚动。内部链接使用 Router，页面跳转后不残留弹窗。
- `HotspotNavigation.tsx` 和独立 SCSS：折叠的 HTML 物件入口，键盘和普通浏览模式使用同一套行为；默认不在三维家具上挂满标签。
- `RoomExperience.tsx`、`RoomCanvas.tsx`、`RoomScene.tsx`：接入 typed hotspot 回调，悬停提示/指针、点击唤起面板；拖动阈值保留，最近表面阻止穿透点击。
- `src/styles/tokens/_colors.scss`、`src/styles/_theme.scss`：增加统一遮罩语义色。
- `RoomInteraction.test.tsx`、`hotspots.test.ts`：HTML 入口/关闭/焦点/路由、真实模型网格解析和安全分发测试。
- `PLANS.md`、`README.md` 和实施计划：更新本阶段状态与后续范围。

## 实际验证

使用已有 Node 24.22.1，临时 PATH 加入 bundled node 和原 npm 路径，未改系统安装：

```bash
npm test
npm run lint
npm run format:check
npm run build
```

- 7 个测试文件，60 项通过。最初 HTML 入口测试 8 项失败，再实现后通过；审阅发现球接缝标签问题，2 项回归先失败再修正并通过。
- `npm run build` 包含 TypeScript 检查；构建、lint、格式检查均成功。首次构建发现测试使用了不适用的 RTL exact 选项，移除该选项后重新通过。
- 独立只读审阅未发现阻断问题；审阅未执行浏览器检查，以下检查由主任务实际执行。
- 浏览器实际点击三维作品墙与左侧询价屏幕，均打开对应面板。原生 modal 生效、背景从可访问树隔离；Escape 后分别恢复 HTML 入口/三维视口焦点，body 滚动样式恢复。
- 从作品面板进入 /projects，main 获得焦点；浏览器后退返回首页，无残留 dialog。旋转拖动后 open dialog 数为 0，复位可用。相机快速重定向继续由现有真实 camera-controls 回归测试覆盖。
- 普通浏览模式 canvas=0，仍可打开简历面板；未生成 PDF 链接或下载入口。测试检查环境按钮禁用，无假的天气滑条/提交表单。
- 390×844 浏览器视口：scrollWidth=390，dialog 宽 352，面板内容和按钮完整；未测真实触屏硬件。临时视口覆盖已恢复。
- 截图：`verification/interactions/mobile-library.png`、`verification/interactions/desktop-library.png`。

## 当前边界

真实项目、资源、CV、联系方式和 Uni 素材尚未提供；面板明确提示待补充，没有虚构项目、经历、价格、链接或提交成功。窗边本轮只提供说明与禁用入口；实际时间/天气在里程碑 05。

完整作品详情/分类筛选、正式内容页面属于里程碑 04；精细模型/材质仍参考已认可四张奥克兰版本图，本次未重做美术。默认 GLB 仍未配置，未来替换模型需保持命名/热点契约。

既有 Three 上游弃用提示与约 1.02 MB 三维懒加载块体积提示仍存在；没有新增依赖、部署、Git 提交或推送。未宣称所有设备性能或完整无障碍认证。
