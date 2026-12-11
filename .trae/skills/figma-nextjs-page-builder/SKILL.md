---
name: figma-nextjs-page-builder
description: Build a Next.js page from a Figma design link. Use when the user provides a Figma preview URL and wants a new page developed to match the prototype. Do not use for redesigning existing pages or for non-Next.js projects.
---

# Figma → Next.js 页面开发

从 Figma 预览链接生成 Next.js 页面的完整流程。适用于 MOKOPCB 项目（Next.js 16 + React 19 + 手写全局 CSS + CMS GraphQL）。

## 前置条件确认

开始前确认以下信息，若缺失则向用户询问一次：

1. **Figma 预览链接** — 从 URL 提取 `node-id`（格式 `1-4824` 或 `1:4824`）
2. **页面路径** — 目标路由，如 `/pcb-manufacturing/`
3. **CMS 草稿页面** — 是否已在 WordPress 创建对应页面（用于 metadata 拉取）
4. **图片资源** — 是否已上传 CMS 媒体库

检查项目结构：

```
src/
  app/
    layout.tsx       # 全局布局，需引入新页面 CSS
    style.css        # 全局 CSS 变量（--home-ink, --home-muted, --home-blue, --home-blue-bright, --home-line, --home-pale）
    home.css         # 首页样式，含 .btn / .btn-blue 组件
    media/[...path]/route.ts  # /media/2026/12/<filename> 代理到 CMS
    <page-slug>/page.tsx      # 新页面路由
    <page-slug>.css           # 新页面样式
    components/      # 可复用组件目录
  lib/
    site.ts          # canonicalUrl, indexable
    wordpress.ts     # entryAt, metadata（CMS GraphQL 拉取）
    media.ts         # mediaUrl 媒体路径转换
```

## 阶段一：Figma 设计数据采集

### 1.1 确认本地 Figma MCP 可用

```powershell
$env:FIGMA_TOOL='get_metadata'
$env:FIGMA_ARGS='{"nodeId":"<node-id>"}'
node .trae/skills/figma-nextjs-page-builder/scripts/figma_mcp_client.mjs
```

若返回 `This node type is not supported`，说明 node-id 指向 page 而非 frame，降级搜索最近的子 frame（通常命名与页面标题一致）。

### 1.2 采集 metadata XML

```powershell
$env:FIGMA_TOOL='get_metadata'
$env:FIGMA_ARGS='{"nodeId":"<frame-node-id>","clientLanguages":"typescript","clientFrameworks":"react,nextjs"}'
node .trae/skills/figma-nextjs-page-builder/scripts/figma_mcp_client.mjs
# 输出写入 figma_metadata.txt
```

metadata 提供所有元素的 **几何坐标与尺寸**：
- `frame` / `group` — 区块容器，用于划分页面结构
- `rounded-rectangle` — 卡片、面板、按钮背景
- `text` — 文本节点，含 `x, y, width, height`（**height ≈ line-height**）
- `ellipse` / `vector` — 装饰图形（编号圆点、箭头等）
- `mask group` + `rounded-rectangle` — 图片容器

### 1.3 采集 get_design_context 文本样式权威数据

这是 **唯一可信的文本样式来源**。遍历所有 `<text id="...">` 节点：

```powershell
$env:FIGMA_TOOL='get_design_context'
$env:FIGMA_ARGS='{"nodeId":"<text-node-id>","clientLanguages":"typescript","clientFrameworks":"react,nextjs","excludeScreenshot":true}'
node .trae/skills/figma-nextjs-page-builder/scripts/figma_mcp_client.mjs
```

返回的 React+Tailwind 代码中提取 className，解析规则见 [references/tailwind-class-parser.md](references/tailwind-class-parser.md)。

**关键发现**：Figma 返回的 Tailwind className 里：
- `text-[Npx]` — 字号
- `leading-[Npx]` — **行高**（不要按常规 "行高 ≥ 字号" 假设，section h2 可能 40px/28px）
- `tracking-[Npx]` — 字距
- `text-[#RRGGBB]` — 颜色
- `font-['Family:Weight']` — 字体 + 粗细

把所有文本节点的权威数据整理成一张表（节点 ID / 元素角色 / 字号 / 行高 / 颜色 / 字距 / 字体粗细）。

### 1.4 生成视觉缩略图做像素对照

通过 oEmbed 或 Figma 导出一张 1280 宽的整页缩略图，逐段裁剪关键区域（hero / 卡片网格 / 表格 / 表单），用于对照实现结果。

## 阶段二：CMS 图片资源核对

通过 CMS GraphQL 确认所有图片文件名与路径：

```graphql
query {
  mediaItems(where: { search: "<keyword>" }) {
    nodes { title sourceUrl mediaItemUrl }
  }
}
```

媒体路径统一格式 `/media/2026/12/<filename.webp>`，由 `media/[...path]/route.ts` 代理。若文件名与 metadata 中看到的不一致，以 CMS 返回为准。

## 阶段三：HTML 结构实现

### 3.1 页面入口 `src/app/<page-slug>/page.tsx`

服务端渲染，`export const dynamic = 'force-dynamic'`，`generateMetadata()` 先 `entryAt('/<page-slug>/')` 查 CMS，有条目则用 CMS metadata，fallback 硬编码 title + canonical + robots。

页面根容器加 CSS 类 `project-home <page-scope>`，复用 design tokens。

### 3.2 结构划分规则

按 metadata 中的 `frame` 层级划 section：

| Figma 元素 | 对应 HTML |
|------------|-----------|
| page frame 直接子级 `<rounded-rectangle y=0 h=600>` | Hero section |
| `<text name="Section Title">` 附近区域 | 独立 `<section>` |
| `<rounded-rectangle>` 成组 | grid / list |
| 5+ 同类型 item | `.section-grid` + `map` 渲染 |

### 3.3 常见组件模式

**卡片网格**：`<Picture>` + 标题 + 描述列表 + CTA 按钮

**表格**：`<dl>` + `.cap-table` 类，每行 `.cap-row`，斑马纹用 `:nth-child(even)`

**流程卡片**：相对定位容器 + 背景图 + overlay 渐变 + 绝对定位文字层

**手风琴 FAQ**：原生 `<details>` + `<summary>`，`details[open] summary` 控制展开态

**表单**：`'use client'` 组件，隐藏 `<input type="file">` + label 触发，placeholder 已填充示例值

### 3.4 头部导航复用

不新建，CSS 复用 CMS 主导航的样式与行为。若主导航 URL 当前为 `#`，需提示用户在 WordPress 菜单把该项改为 `/<page-slug>/`。

## 阶段四：CSS 权威校正

### 4.1 优先级规则

1. **get_design_context 返回值** — 最高优先级，不可凭视觉猜测覆盖
2. **metadata 几何尺寸** — 用于布局、间距、宽高
3. **缩略图像素对比** — 用于颜色微调（如 hero 背景色）
4. **全局 CSS 变量** — 优先复用 `--home-*`，缺失才硬编码

### 4.2 文本样式校正清单

对每个文本元素，**必须**与 get_design_context 返回值完全一致：

- 字号（`font-size`）
- 行高（`line-height`）
- 字距（`letter-spacing`，注意是负值！）
- 颜色（CSS 变量 / hex 原样写入）
- 字体粗细（`font-weight`）

**禁止**：不看权威数据直接按视觉猜字号。

### 4.3 间距核算方法

从 metadata 的 y 坐标推算：

```
section h2 y=760
section subtitle y=808
→ subtitle margin-top ≈ 808 - 760 - line-height(h2) ≈ 808 - 760 - 28 = 20px
```

卡片网格 gap = 相邻卡片 x1 差值 - 卡片 width。

### 4.4 Hero 区特殊处理

- Hero 背景图 1920 宽，但内容区通常在 1480~1500 宽内居中（padding-left 约 210-217px）
- `.hero-inner` 用 `width: min(calc(100% - 48px), 1486px); margin-inline: auto;`
- h1 字号可能用 MiSans 而非 HONOR Sans（由 get_design_context 确认）

### 4.5 section h2 行高异常

Figma 常返回 `font-size: 40px / line-height: 28px`（行高 < 字号），这是 Figma 原生行为，**保留原样**，不要改成常规的 40px 行高。

### 4.6 响应式断点

默认四个断点，按 Figma 移动端设计稿（若有）调整：

```css
@media (max-width: 1200px) { ... }   /* 收紧 gap */
@media (max-width: 1024px) { ... }   /* 3→2 列 / 单列 */
@media (max-width: 768px)  { ... }   /* 完全单列 / padding 减小 */
@media (max-width: 640px)  { ... }   /* 字号整体缩小 */
```

断点内先改 grid 列数、再改字号/间距，最后处理特殊组件。

## 阶段五：校验与收尾

### 5.1 类型检查

```powershell
cd <project-root>
npm.cmd run typecheck
```

**注意**：Windows PowerShell 5 必须用 `npm.cmd`（或 `npm.cmd.cmd`），不能用 `npm`。

### 5.2 构建验证

若用户授权运行 `npm.cmd run build`，检查 `.next/` 产物是否正常生成，以及新页面路由是否出现在 `prerender-manifest.json` 中。

### 5.3 最终交付说明

向用户输出：
- 新页面路由：`/<page-slug>/`
- 所有创建/修改的文件列表
- 构建命令执行结果（typecheck / build）
- CMS 主导航配置提醒（如 URL 仍为 `#`）
- 暂未处理的风险点（如表单后端未接入）

## Windows + PowerShell 5 注意事项

1. **命令分隔**：不支持 `&&` / `||`，用 `;` 或分两条执行
2. **npm 调用**：`npm.cmd run build`，不是 `npm run build`
3. **目录创建**：`New-Item -ItemType Directory -Force -Path "path"`，不是 `mkdir -p`
4. **Shell 脚本执行**：`node path/to/script.mjs`，确保路径正确
5. **文件搜索**：`Select-String -Path "D:\..." -Pattern "..."`，`Grep` 跨盘会报 `os error 123`
6. **环境变量**：`$env:VAR='value'` 后下一条命令生效
