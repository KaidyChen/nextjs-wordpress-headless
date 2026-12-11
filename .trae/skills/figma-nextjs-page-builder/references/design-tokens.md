# MOKOPCB 项目设计令牌（Design Tokens）

## CSS 变量

来自 `src/app/home.css`，`.project-home` 作用域：

```css
.project-home {
  --home-ink: #0f1e33;           /* 主文字色 */
  --home-muted: #5a6b85;         /* 次要文字色 */
  --home-blue: #1d63e6;          /* 品牌蓝 */
  --home-blue-bright: #1677ff;   /* 亮蓝/按钮色 */
  --home-navy: #0b1a33;          /* 深蓝（遮罩渐变等） */
  --home-pale: #f4f7fb;          /* 浅灰背景（区块交替背景） */
  --home-line: #e3e9f2;          /* 分割线 */
}
```

**不要**在全局 CSS 中硬编码这些值，优先复用变量。

## 按钮组件（已在 home.css）

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid transparent;
  border-radius: 22px;
  font-family: inherit;
  font-weight: 600;
  text-decoration: none;
}
.btn-blue {
  color: #fff;
  background: var(--home-blue-bright);
}
.btn-outline {
  border-color: var(--home-line);
  color: #0F1E33;
  background: #fff;
}
```

## 字体栈

```css
.project-home {
  font-family: "HONOR Sans", "MiSans", "Arial", sans-serif;
}
```

Figma 可能返回 MiSans / HONOR_Sans / DM_Sans / PingFang_SC，实现时按 CSS 变量中的字体栈 fallback 处理，精确匹配字体族名不重要。

## 内容区宽度

- 大多数 section 内容居中在 `home-inner`，宽 1216px（1920 - 左右各 352）
- Hero 内容区通常 1486px 左右，hero-inner 单独控制
- Hero 标题起始 x ≈ 212~217px

## 媒体路径

CMS WordPress 媒体上传后路径为 `/wp-content/uploads/2026/12/<filename>`，经 `src/app/media/[...path]/route.ts` 代理后变为 `/media/2026/12/<filename>`。

实现时直接写：
```typescript
const imagePath = (name: string) => `/media/2026/12/${name}`;
```

## 响应式断点

| 断点 | 调整策略 |
|------|----------|
| max-width: 1200px | 收紧 gap（90px → 48px） |
| max-width: 1024px | 3列 → 2列，Hero 缩小，表行改单列 |
| max-width: 768px | 所有 grid 改单列，padding 减小到 48px |
| max-width: 640px | 字号整体缩小，Hero 最小化 |

断点内顺序：先改 grid 列数 → 再改字号/间距 → 最后处理特殊组件（按钮满宽、统计垂直排列等）。
