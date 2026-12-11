# Tailwind className 解析规则

Figma `get_design_context` 返回 React+Tailwind 代码，其中 className 是唯一可信的文本样式来源。

## 格式与映射

| Tailwind | CSS | 说明 |
|----------|-----|------|
| `text-[Npx]` | `font-size: Npx` | 字号，不要跟行高混淆 |
| `leading-[Npx]` | `line-height: Npx` | Figma 可能返回行高 < 字号，保留原样 |
| `tracking-[Npx]` | `letter-spacing: Npx` | 通常是负值 -0.45px |
| `text-[#RRGGBB]` | `color: #RRGGBB` | 原样写入 |
| `font-['Family:Weight']` | `font-family` + `font-weight` | 见下方权重映射 |

## 字体权重映射

| Figma weight | CSS font-weight |
|--------------|-----------------|
| Regular | 400 |
| Medium | 500 |
| DemiBold | 600 |
| Bold | 700 |

## 实战示例

Figma 返回：
```
className="font-['HONOR_Sans:Bold'] leading-[28px] text-[#0f1e33] text-[40px] tracking-[-0.45px]"
```

→ CSS：
```css
font-size: 40px;
line-height: 28px;      /* 行高 < 字号，保留原样 */
color: #0f1e33;
font-weight: 700;
letter-spacing: -0.45px;
```

## 批量提取

对所有 `<text id="...">` 节点逐个调用 get_design_context，提取包含 `font-['` 的 className 行。

PowerShell 单条调用：
```powershell
$env:FIGMA_TOOL='get_design_context'
$env:FIGMA_ARGS='{"nodeId":"1:4887","clientLanguages":"typescript","clientFrameworks":"react,nextjs","excludeScreenshot":true}'
node scripts/figma_mcp_client.mjs
```

## 字体族例外

Figma 可能声明 MiSans / HONOR_Sans / DM_Sans / PingFang_SC，实现时按项目全局字体栈 fallback 处理，不必精确匹配字体族名。
