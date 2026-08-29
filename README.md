# 睡眠记录

一款移动端睡眠追踪 WAP 应用，基于 React + TypeScript 构建。

**[在线体验](https://raylic.github.io/sleep-record/)**

## 功能概览

### 睡眠记录（主页）

- 实时时钟显示，精确到秒
- 今日状态卡片：入睡时间、起床时间、睡眠时长
- 一键记录：点击「入睡」按钮记录当前时间，醒来后点击「起床」
- 按钮自动互斥：未入睡时起床按钮禁用，已入睡后入睡按钮禁用
- 最近 7 天历史记录列表，显示每天的入睡和起床时间

### 睡眠日历

- 月视图日历，周一起始
- 支持前后月份切换
- 日期标记：完整记录显示紫色圆点，部分记录显示黄色圆点
- 今日高亮 + 选中状态
- 点击任意日期弹出底部编辑面板，支持新增、修改、删除记录
- 时间选择器精确到分钟

### 历史数据

- 日 / 周 / 月 三个时间维度切换
  - **日**：最近 14 天逐日数据
  - **周**：最近 8 周平均值
  - **月**：最近 6 个月平均值
- 统计卡片：平均睡眠时长、平均入睡时间、记录天数
- 睡眠时长柱状图（SVG）
- 入睡时间折线图（SVG）
- 空状态友好提示

## 技术栈

| 层面 | 选型 |
|---|---|
| 框架 | React 19 + TypeScript |
| 构建 | Vite |
| 样式 | Tailwind CSS v4（oklch 色彩系统） |
| 状态 | Zustand + localStorage 持久化 |
| 路由 | React Router（HashRouter） |
| 图表 | 纯 SVG 组件，零依赖 |
| 部署 | GitHub Pages + GitHub Actions |

## 本地开发

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build
```

## 项目结构

```
src/
├── main.tsx / App.tsx          # 入口与路由
├── index.css                   # Tailwind 主题配置
├── stores/sleepStore.ts        # Zustand 数据层
├── types/sleep.ts              # 类型定义
├── utils/
│   ├── time.ts                 # 时间格式化工具
│   └── mock.ts                 # Mock 数据生成
├── components/
│   ├── Layout.tsx              # 共享布局
│   ├── Clock.tsx               # 实时时钟
│   ├── StatusCard.tsx          # 今日状态卡
│   ├── ActionButton.tsx        # 入睡/起床按钮
│   ├── HistoryList.tsx         # 历史记录列表
│   └── Toast.tsx               # Toast 提示
└── pages/
    ├── TrackerPage.tsx         # 主页
    ├── CalendarPage.tsx        # 日历页
    └── HistoryPage.tsx         # 历史数据页
```
