# CLAUDE.md

本文件为 Claude Code (claude.ai/code) 在本仓库中工作时提供指引。

## 项目概述

移动端优先的睡眠记录 PWA 应用（睡眠记录），部署在 GitHub Pages：`https://raylic.github.io/sleep-record/`。界面语言为简体中文。

## 常用命令

| 命令 | 用途 |
|---|---|
| `pnpm dev` | 启动开发服务器，端口 5174（支持局域网访问） |
| `pnpm build` | 先执行 TypeScript 类型检查 (`tsc -b`)，再构建生产版本到 `dist/` |
| `pnpm lint` | 运行 oxlint（非 ESLint） |
| `pnpm preview` | 本地预览生产构建 |

项目未配置测试框架。

## 架构

**技术栈**：React 19、TypeScript（严格模式）、Vite 8、Tailwind CSS v4（oklch 色彩主题）、Zustand、React Router（HashRouter）。

**路由** — `App.tsx` 中通过 `HashRouter` 定义三个页面：
- `/` → `TrackerPage` — 实时时钟、睡眠/唤醒按钮、今日状态卡片、近 7 天历史
- `/calendar` → `CalendarPage` — 月历视图，底部弹出编辑器支持增删改
- `/history` → `HistoryPage` — 按日/周/月聚合统计，手写 SVG 图表

**状态管理**：单一 Zustand Store（`src/stores/sleepStore.ts`），通过 localStorage 持久化，key 为 `sleep_records`。数据模型为 `Record<string, SleepRecord>`，以日期字符串（`YYYY-MM-DD`）为键，每条记录包含 ISO 8601 格式的 `sleep` 和 `wake` 时间戳。

**关键文件**：
- `src/utils/time.ts` — 核心时间处理模块（18 个函数，覆盖日期键生成、格式化、时长计算、聚合等）
- `src/index.css` — Tailwind v4 `@theme` 配置，定义深色 oklch 色彩方案
- `public/sw.js` — Service Worker（缓存优先策略，支持离线使用）

**无后端** — 所有数据存储在 localStorage 中。首次加载时通过 `App.tsx` 中的 `seedMock()` 填充 20 天模拟数据。

## 开发约定

- 图表使用纯 SVG 实现（无图表库），新增可视化也应遵循此方式。
- Tailwind v4 使用 CSS 中的 `@theme` 指令配置，而非 `tailwind.config.js`。
- 代码检查工具为 **oxlint**（配置文件 `.oxlintrc.json`），非 ESLint。
- Vite 的 base 路径为 `/sleep-record/`，用于 GitHub Pages 部署。
- 包管理器为 pnpm（v11.24.0，通过 `packageManager` 字段指定）。
