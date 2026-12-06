# 里程碑 01 交付记录

日期：2026-10-24（Pacific/Auckland）。用户已确认方案 1：React/TSX 组件结构与逻辑同文件，样式、数据和公共变量独立。

## 已交付

- React 19.3.1、TypeScript 5.9.3、Vite 8.3.5、React Router 7.18.4；直接依赖精确锁定，并与 lockfile 校验一致。
- 首页及 `/projects`、`/library`、`/resume`、`/about`、`/contact`，未知 URL 有返回首页入口。
- 共享 Button、ButtonLink、Panel，普通 HTML 导航、小屏 disclosure 菜单、跳转正文链接及导航后的标题/焦点管理。
- 首页使用最新本地概念图，并明确标注静态图片与后续真实 3D 阶段。
- 独立 SCSS Modules；公共颜色、间距、字体、动效和圆角集中管理。
- 代码文件有用途备注；原 ZIP、解压原文和旧参考图保留。
- 已将项目级规则和四个 skills 接入根目录，未更改全局 Codex 配置。

## 文件职责

| 路径 | 职责 |
| --- | --- |
| `src/app/` | 路由、页面壳、导航后标题与焦点、行为测试 |
| `src/components/navigation/` | 桌面/小屏导航和菜单行为 |
| `src/components/ui/` | 原生按钮、路由链接按钮、共享面板 |
| `src/features/home/` | 首页文案、布局和入口 |
| `src/features/pages/` | 内容占位页和 404 |
| `src/data/pages.ts` | 类型化页面元数据，不含虚构个人资料 |
| `src/scene/ScenePlaceholder.tsx` | 下一阶段真实场景的替换位置 |
| `src/styles/` | 设计变量与全局基础样式 |
| `src/assets/`、`public/` | 本地概念图和独立 SVG 图标 |
| 根目录工具配置 | 开发、构建、类型/代码/格式检查与测试 |
| `README.md` | 启动、维护位置与主机路由重写要求 |

## 实际执行的验证

本机默认 Node 20.18 不满足当前工具要求；使用已安装的 Node 24.22.1，没有修改系统 Node。以下命令均在临时 PATH 指向该 runtime 后执行：

```bash
export PATH="/Users/weipeisen/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH"
npm run typecheck
npm run lint
npm test
npm run format:check
npm run build
```

| 检查 | 结果 |
| --- | --- |
| TypeScript strict | 通过，退出码 0 |
| ESLint | 通过，退出码 0 |
| Vitest + Testing Library | 14/14 通过 |
| Prettier | 通过 |
| 生产构建 | 通过，42 模块 |
| npm install 自带 audit | 安装时 246 个包，报告 0 个已知漏洞；不是安全审计结论 |
| 原始资料完整性 | ZIP SHA-256 和全部 22 个原文件逐字节比对通过 |
| package/lockfile | 全部直接版本一致 |

初始测试先观察到缺失页面行为导致的失败，再实现路由；后续独立代码审阅发现的两个问题也有先失败后通过的回归验证。

## 浏览器实际检查

- 320、390、768、1440 CSS 像素宽度：首页 document scrollWidth 均等于 viewport 宽度，无横向溢出。
- 390 宽度：菜单可展开；Escape 关闭并把焦点归还按钮；点击作品后关闭且正文获得焦点；展开后浏览器后退也正确关闭。
- 简历页直接刷新正常；`/PROJECTS/` 页面及标题与作品页保持一致。
- 生产构建 `127.0.0.1:4173` 的六个基本路由与未知地址均显示预期标题和 H1；未知地址刷新保持恢复页。
- 生产首页概念图成功加载，naturalWidth=1448，没有 canvas，保持真实状态说明。
- 主色变量临时改成 `#165c61`，原生菜单按钮文字和首页 ButtonLink 背景均变为 `rgb(22, 92, 97)`；已恢复 `#9c4f35`。
- 开发预览浏览器采集到的 error/warn 日志为空。
- 预览截图：`verification/foundation-desktop.png`、`verification/foundation-mobile.png`。

## 代码审阅修复

1. 页面元数据使用 Router 的 `matchPath`，解决尾斜杠、大小写与路由匹配不一致的问题。
2. 导航 disclosure 随历史条目重新初始化，解决后退/前进后菜单残留的问题。

## 当前限制及下一步

- 当前没有真实 3D、模型、热点、环境切换、业务内容界面或后端；不要把图片预览当作 3D 成品。
- 概念 PNG 为原图副本，约 2.77 MB；后续资产阶段应压缩并按设备预算优化，当前没有性能达标声明。
- 作品、简历、真实链接和联系方式待提供；没有假下载、假提交或数据发送。
- 未来部署的主机需要把应用路由重写到 `index.html`；本次只验证了本地 Vite 开发/生产预览，不代表已验证某个线上主机。
- 本次为单个桌面浏览器与响应式视口验证，不是实际手机设备矩阵、读屏器审计、WCAG 认证或渗透测试。
- 新仓库无提交历史，无法从已有版本派生 linked worktree；使用当前目录的新分支 `codex/foundation`，未创建提交、推送、PR 或线上部署。
- 下一阶段按照 `milestones/02-scene.md`，先用可替换几何体建立真实场景、相机与 WebGL 替代入口；保留本轮 HTML 导航和样式体系。
