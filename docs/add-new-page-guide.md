# 新增页面开发操作手册

本文档根据当前项目框架（Next.js 16.5 App Router + WordPress/WPGraphQL）整理。适用于在现有框架中新增代码维护型页面，包含英文路由、多语言文案、图片覆盖、CSS、WordPress SEO、站内链接和发布验收。

## 1. 页面内容由哪里维护

| 内容类型 | 内容维护位置 | Next.js 页面代码 |
| --- | --- | --- |
| 博客文章正文 | WordPress | 通常不需要新增；通用动态路由和 `Article` 组件负责渲染 |
| 非博客定制页面的模块、正文、卡片和 FAQ | Next.js | 新增页面组件和样式 |
| 定制页面的 SEO 标题、描述、canonical 和语言翻译关系 | WordPress Page、Yoast SEO、Polylang | 页面通过 WPGraphQL 读取并生成 metadata |

每个代码维护型页面仍需在 WordPress 创建并发布对应语言的 Page。Next.js 页面负责页面视觉结构和文案，CMS Page 提供 SEO 和翻译元数据。

## 2. 当前 URL 和路由约定

- 默认英语不带语言前缀，例如 `/pcb-test/`。
- 法语使用 `/fr/` 前缀，例如 `/fr/pcb-test/`。
- 支持的语言从环境变量 `SITE_LOCALES` 读取；当前默认值是 `en,fr`。
- 项目通过 `src/proxy.ts` 解析 URL 语言，并在根布局输出对应的 HTML `lang`。
- 项目使用 `src/app/[[...slug]]/page.tsx` 接收 WordPress 通用页面和带语言前缀的路径。**不要新建 `src/app/fr/...` 目录**；小语种定制页面由路径注册表和动态路由分发。

## 3. 新增双语定制页面的文件结构

以下以 `/pcb-test/` 和 `/fr/pcb-test/` 为例：

```text
src/
├─ app/
│  ├─ pcb-test/
│  │  └─ page.tsx                 # 默认英语的 Next.js 路由入口
│  ├─ pcb-test.css                # 页面基础样式
│  ├─ layout.tsx                  # 导入全局页面样式
│  └─ [[...slug]]/
│     └─ page.tsx                 # 小语种代码页面分发
├─ components/
│  └─ pages/
│     ├─ pcb-test.tsx             # 共用页面结构
│     └─ pcb-test.fr.module.css   # 可选：法语专属样式
├─ content/
│  ├─ pages/
│  │  └─ routes.ts                # 页面各语言 URL 注册
│  └─ locales/
│     └─ fr/pages/pcb-test.ts     # 法语文案及可选图片
└─ lib/
   └─ page-copy.ts                # 页面文案/媒体注册
```

现有参考页面：

- 英文入口：`src/app/pcb-design-engineering/page.tsx`
- 共用组件：`src/components/pages/pcb-design-engineering.tsx`
- 法语内容：`src/content/locales/fr/pages/pcb-design-engineering.ts`
- 路由注册：`src/content/pages/routes.ts`

## 4. 在 WordPress 创建页面记录

1. 新建英文 Page，固定链接设为 `pcb-test`，发布后公开 URI 应为 `/pcb-test/`。
2. 在 Yoast 中填写英文 SEO 标题、描述、robots 和 canonical。
3. 新建法语 Page，发布后公开 URI 应与前端计划一致，例如 `/fr/pcb-test/`。
4. 使用 Polylang 将法语 Page 与英文 Page 关联为翻译。
5. 在法语 Page 的 Yoast 中填写法语 SEO 字段；canonical 指向正式前端域名下该语言的 URL，例如 `https://www.mokopcb.com/fr/pcb-test/`。
6. 确认 WPGraphQL 能读取这些已发布 Page 的 `language`、`translations` 和 Yoast SEO 字段。

路由必须和 WordPress 公布的 URI 对齐。若法语 slug 不同，应在代码注册表中使用实际法语 URI。

## 5. 创建默认英语路由入口

在 `src/app/pcb-test/page.tsx` 创建默认英语路由。页面入口读取 CMS Page 的 SEO metadata，再渲染共用页面组件：

```tsx
import { notFound } from 'next/navigation';
import { entryAt, metadata } from '../../lib/wordpress';
import { PcbTestPage } from '../../components/pages/pcb-test';

const pagePath = '/pcb-test/';

export async function generateMetadata() {
  const entry = await entryAt(pagePath);
  if (!entry || entry.__typename !== 'Page') notFound();
  return metadata(entry);
}

export default function Page() {
  return <PcbTestPage locale="en" />;
}
```

Next.js 16 使用 App Router 文件系统路由。独立英文页面由 `src/app/<slug>/page.tsx` 创建；不要把整个 JSX 塞进通用 `[[...slug]]` 路由。

## 6. 创建共享页面组件

在 `src/components/pages/pcb-test.tsx` 中维护页面结构。组件接收 `locale`，用 `pageCopy()` 获取本地化文字，用 `pageMedia()` 获取本地化图片或默认图片。

当前 `pageCopy()` 和 `pageMedia()` 定义在 `src/lib/page-copy.ts`。添加页面后要把新页面 key 加入 `PageCopyKey`，并在对应语言字典登记。

## 7. 添加基础 CSS 和语言专属样式

在 `src/app/pcb-test.css` 编写基础页面样式，并在 `src/app/layout.tsx` 中导入：

```tsx
import './pcb-test.css';
```

全局 CSS 会随根布局加载，因此所有选择器必须带页面专属根 class，例如 `.pcb-test-page`，避免影响其他页面。

若法语按钮或文案长度需要独立布局，在 `src/components/pages/pcb-test.fr.module.css` 中添加 CSS Module，并仅在法语状态下应用。CSS Module 的 class 局部生效，不要把法语补丁写成会影响全站的通用选择器。

## 8. 添加小语种文案和图片覆盖

按照语言和页面归档：

```text
src/content/locales/fr/pages/pcb-test.ts
src/content/locales/es/pages/pcb-test.ts
```

文件示例：

```ts
export const pcbTestFrContent = {
  copy: {
    'PCB Test': 'Test PCB',
    'Request a Quote': 'Demander un devis',
  },
  media: {
    // 只覆盖法语页面需要替换的图片。
    // heroBackground: '/media/2026/12/fr/pcb-test-hero.webp',
  } as Record<string, string>,
};
```

页面中使用的文案 key 应与 `copy` 对象中的英文源字符串一致。遗漏的译文会回退到组件传入的英文文本。

媒体 key 不能随意命名，必须先查看组件里 `media('key', fallbackPath)` 的第一个参数。例如：

```tsx
const heroImage = pageMedia(locale, 'pcb-test', 'heroBackground', '/media/2026/12/pcb-test-hero.webp');
```

那么法语媒体对象就使用 `heroBackground`。没有对应覆盖时使用默认英文图片。媒体路径使用 `/media/...` 前缀。

然后更新 `src/lib/page-copy.ts`：

1. 将 `'pcb-test'` 加入 `PageCopyKey`。
2. 导入法语内容文件。
3. 在 `localeDictionaries.fr` 中登记 `'pcb-test': pcbTestFrContent`。

如果要支持其他小语种，也要创建 `src/content/locales/<locale>/pages/pcb-test.ts`，并在对应字典中注册。

## 9. 注册小语种路由并接入分发

在 `src/content/pages/routes.ts` 中登记每种语言的完整路径：

```ts
export const codePageRoutes = {
  'pcb-design-engineering': {
    en: '/pcb-design-engineering/',
    fr: '/fr/pcb-design-engineering/',
  },
  'pcb-test': {
    en: '/pcb-test/',
    fr: '/fr/pcb-test/',
  },
} as const;
```

**路由表登记本身不会自动渲染新模板。**当前 `src/app/[[...slug]]/page.tsx` 对代码页面采用显式分发。需要为新页面添加分发分支：

1. 根据 `resolveCodePage(path)` 判断是否命中 `pcb-test`。
2. 通过 `entryAt(path)` 读取对应语言的已发布 WordPress Page；不是有效 Page 时调用 `notFound()`。
3. 渲染 `<PcbTestPage locale={codePage.locale} />`。

英文专用路由由 `src/app/pcb-test/page.tsx` 处理；小语种 URL 则由 catch-all 接收并进入上述分发逻辑。该动态路由的 `generateMetadata()` 已按请求路径从 WordPress 读取 metadata。

## 10. 正确生成语言内链

共享页面内的链接要按当前语言生成，不能只写英语 URL：

- 指向已在 `routes.ts` 登记的代码维护页面时，使用 `localizedHref(href, locale)`。
- 指向 WordPress 中有 Polylang 翻译、且不同语言 slug 可能不同的页面时，使用 `localizedContentHref(href, locale)`。
- CMS 菜单要按语言分别维护；站点导航开启时，法语菜单变量为 `CMS_PRIMARY_MENU_FR` 和 `CMS_FOOTER_MENU_FR`。
- 图片 `/media/...`、API `/api/...` 和预览 URL 不是普通页面链接，不添加语言前缀。

检查每个按钮、卡片链接、Logo、页脚和正文内链，确保法语页不会意外跳回英语路径。

## 11. 新增语言时更新环境变量

当前 `SITE_LOCALES` 默认是 `en,fr`。新增西班牙语时，在 `.env.local` 和部署环境变量中设置：

```dotenv
SITE_LOCALES=en,fr,es
```

若 WordPress 菜单启用，还要配置对应语言的菜单变量，例如 `CMS_PRIMARY_MENU_ES`、`CMS_FOOTER_MENU_ES`。只有首页博客按分类筛选文章时，才需要另外设置 `MOKOPCB_BLOG_CATEGORY_SLUG_ES`。

不要提交 `.env.local`、部署密钥或其他真实凭证。`SITE_LOCALES`、CMS 菜单和博客分类设置应按实际部署环境维护。

## 12. SEO、canonical、hreflang 和 sitemap 检查

当前 `metadata(entry)` 会使用 WordPress Page 的 Yoast 字段生成页面 metadata，并根据 Polylang `translations` 输出 canonical 和语言替代链接。站点地图从 WordPress 查询已发布页面及其翻译，因此代码维护页面也要有已发布 CMS Page。

验收时逐项检查：

- `/fr/pcb-test/` 的源代码中 `<html lang="fr">` 正确。
- HTML 标题、描述、robots 和 Open Graph 信息来自该语言的 CMS Page/Yoast。
- canonical 指向同语言的正式前端页面，不指向 CMS 域名或英语页。
- 英法页面的 hreflang 相互指向正确；有英语翻译时检查 `x-default`。
- `/sitemap.xml` 中包含已发布页面，语言 alternates 正确。
- 未关联翻译的页面不会错误地产生语言替代链接。

页面 H1 和模块正文由代码维护；SEO title/description 等搜索元信息仍在 WordPress 管理。

## 13. 本地开发与验收

在项目根目录启动本地站点：

```powershell
npm.cmd run dev -- --hostname 127.0.0.1
```

访问英语和小语种 URL，检查页面主体、移动端布局、译文长度、按钮折行、图片覆盖及默认图回退。逐个点击页面 CTA 和菜单，确认链接保留当前语言。然后检查页面源代码中的 `lang`、canonical、hreflang 和 SEO 文案。

代码检查命令：

```powershell
npm.cmd run typecheck
npm.cmd run build
```

部署到正式环境前，确认生产环境的 `SITE_URL`、`WORDPRESS_URL`、`SITE_LOCALES` 与正式域名和语言配置匹配。

## 14. 新增双语定制页面检查清单

- [ ] WordPress 中英文 Page 均已发布，Polylang 翻译关系正确。
- [ ] Yoast 的语言 SEO 字段和 canonical 指向正确。
- [ ] 新增 `src/app/<slug>/page.tsx` 英文入口。
- [ ] 新增 `src/components/pages/<slug>.tsx` 页面组件。
- [ ] 新增页面 CSS 并在 `src/app/layout.tsx` 导入，选择器带唯一页面根 class。
- [ ] 在 `src/content/pages/routes.ts` 登记完整多语言路径。
- [ ] 在 `src/app/[[...slug]]/page.tsx` 中接入小语种页面分发。
- [ ] 新增 `src/content/locales/<locale>/pages/<slug>.ts` 并在 `src/lib/page-copy.ts` 注册。
- [ ] 如有需要，为小语种添加独立 CSS Module 和 `media` 图片覆盖。
- [ ] 页面中的站内链接、菜单和语言切换器均指向当前语言。
- [ ] 核对 HTML `lang`、canonical、hreflang、sitemap 和移动端布局。
- [ ] 运行 `npm.cmd run typecheck` 和 `npm.cmd run build`。
