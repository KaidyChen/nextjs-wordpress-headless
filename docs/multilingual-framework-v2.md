# 多语言页面框架迭代说明

**版本：** 多语言页面框架 v2.0  
**日期：** 2026-12-11

## 迭代目标

项目采用混合内容管理：博客文章由 WordPress 管理正文并通过 WPGraphQL 渲染；非博客定制页面的模块结构和页面文案由 Next.js 代码管理；所有页面的 SEO 元数据、canonical 和翻译关系由 WordPress / Yoast / Polylang 管理。

这次迭代保留现有英语专用路由，加入 URL locale 识别、代码维护页面注册、法语 PCB Design & Engineering 页面、语言感知的文档 `lang`、翻译链接、hreflang 和 sitemap alternates。

## CMS后台插件列表
Add WPGraphQL SEO，Polylang Pro，WP GraphQL Polylang(https://github.com/valu-digital/wp-graphql-polylang)

## URL 规则和路由分发

- 默认英语不带前缀，例如 `/pcb-design-engineering/`。
- 法语使用 `/fr/` 前缀，例如 `/fr/pcb-design-engineering/`。
- `SITE_LOCALES` 用逗号分隔支持的 URL locale，默认值为 `en,fr`。
- `src/content/pages/routes.ts` 登记由代码渲染的定制页面及其语言路径。
- 英语已有的专用 App Router 页面继续优先处理；其他带 locale 的路径进入 `src/app/[[...slug]]/page.tsx`，由页面注册表决定使用定制模板还是 WordPress 通用文章模板。
- 没有登记为定制页的法语页面继续由 CMS 内容和通用 `Article` 组件渲染。

首个代码维护型双语页面：

| 页面 | 路径 | 页面组件 | 文案来源 |
|---|---|---|---|
| PCB Design & Engineering | `/pcb-design-engineering/` | `src/components/pages/pcb-design-engineering.tsx` | 当前英文页面文案 |
| PCB Design & Engineering（法语） | `/fr/pcb-design-engineering/` | 同一共享组件 | `src/content/locales/fr/pages/pcb-design-engineering.ts` |

页面结构和基础 CSS 只维护一份。语言文案按 `src/content/locales/<locale>/pages/<page>.ts` 归档，例如法语放在 `fr/pages/`、西班牙语放在 `es/pages/`。页面文件包含 `copy` 文案和可选的 `media` 图片映射；没有配置图片 key 时自动回退到组件提供的默认英语图片。需要语言专属样式时，使用单独的 CSS Module，例如 `src/components/pages/pcb-design-engineering.fr.module.css`；样式通过页面根 class 和模块局部 class 限定，不影响英语及其他页面。新增其他语言时，为该语言维护文案、页面路由映射和必要的 CSS Module，不复制整页 JSX/基础 CSS。

PCB Design & Engineering 当前可覆盖的静态图片 key：`heroBackground`、`optionStartingFromScratch`、`optionSchematicReady`、`optionExistingPcbDesign`、`optionProductionFilesReady`、`optionPrototypeValidation`、`optionNotSureWhereToStart`、`toolsSoftware`、`highlightIndustrialControl`、`highlightWearableMedical`、`highlightBgaCommunication`。媒体值使用公开前端路径，例如 `/media/2026/12/fr/hero.webp`。Latest Blog 卡片仍使用 CMS 对应语言文章的特色图片。

## 内容所有权

### 代码维护的定制页面

页面布局、模块顺序、卡片、FAQ 和页面内 CTA 文案由代码维护。不同页面可以拥有不同的数据结构，不要求建立覆盖所有页面的统一 CMS 字段组。

每个定制页面仍需在 WordPress 中建立对应语言的已发布 Page，并用 Polylang 关联各语言版本。Next.js 不使用这些 Page 的正文绘制定制 UI；它们用于提供 Yoast SEO 字段、语言代码和翻译 URL。页面 H1/模块文案由代码控制，搜索结果标题、描述、canonical、robots 和社交分享信息由 CMS 控制。

### 博客文章

文章正文和文章字段由 WordPress 管理。WPGraphQL 返回的语言、文章 URI、标题、正文和 Yoast SEO 字段用于确定语言版本并通过通用文章模板显示。定制页面的 Latest Blog 卡片也改为从 WPGraphQL 读取当前语言的已发布文章。

## 语言、链接和 SEO

- `src/proxy.ts` 从 URL 前缀解析 locale，并把请求语言和路径传给应用。
- `src/app/layout.tsx` 对带语言前缀的页面根据 URL 输出 `<html lang="…">`；默认无前缀页面和后台预览沿用 CMS 站点语言（站点外壳关闭时回退到默认 locale）。
- `src/lib/wordpress.ts` 查询 Page/Post 的 `language` 和 `translations`，并从当前语言对应的 WordPress 记录读取 Yoast SEO 字段。
- `metadata(entry)` 输出 CMS canonical，并基于 Polylang translation URI 生成 `alternates.languages`；存在英语翻译时同时生成 `x-default`。CMS 域名会映射到公开前端域名。
- `src/app/sitemap.ts` 为页面和文章输出同一组语言 alternates，并继续尊重 noindex 和 canonical 规则。
- 定制页面和 CMS 正文中的内部链接优先使用 CMS 翻译关系解析目标 URL，以支持各语言不同的 slug；通过 `localizedHref` 生成的链接在没有专属 slug 映射时也会按当前 locale 添加前缀，例如 `/pcb-quote/` → `/fr/pcb-quote/`。资源、API、预览和框架路径不添加前缀。`src/content/pages/routes.ts` 中登记的代码页面使用其明确的语言路径。
- 语言切换器从当前 WordPress 页面及其 Polylang translations 获取地址，不通过机械替换 `/fr/` 前缀生成链接。

CMS 中的 canonical 应填写对应语言的公开前端 URL。例如法语页面应 canonical 到 `https://www.mokopcb.com/fr/pcb-design-engineering`。避免把 canonical 指到 CMS 域名、英文页面或会发生重定向的旧首页别名。

## 新增语言或代码页面

1. WordPress 中创建已发布的语言版本，通过 Polylang 与原页面关联，并在 Yoast 中维护该语言的 SEO 字段和公开前端 canonical。
2. 在 `SITE_LOCALES` 中登记 URL locale。
3. 对代码维护页面，在 `src/content/pages/routes.ts` 中登记该 locale 的路径，并在 `src/content/locales/<locale>/pages/<page>.ts` 中补齐页面文案。新 locale 需要在 `src/lib/page-copy.ts` 登记对应页面文案模块。
4. 页面路由要与 WordPress 记录的公开 URI 一致；不同语言 slug 可以不同。
5. 配置该语言的 WordPress 菜单：`CMS_PRIMARY_MENU_<LOCALE>` 和 `CMS_FOOTER_MENU_<LOCALE>`，例如法语的 `CMS_PRIMARY_MENU_FR`。法语不会悄悄回退到英语菜单。
6. 如首页博客区块使用按分类筛选的文章，配置 `MOKOPCB_BLOG_CATEGORY_SLUG_<LOCALE>`，例如 `MOKOPCB_BLOG_CATEGORY_SLUG_FR`。
7. 检查页面渲染语言、所有站内链接、canonical、hreflang、sitemap 和无翻译时的回退行为。

## 当前覆盖范围

当前代码维护页面注册表包含英语和法语的 PCB Design & Engineering 页面。要为其他定制页面开放法语 URL，必须为该页面增加实际的法语文案和注册路由；仅在 WordPress 中创建翻译记录不会让英文定制模板自动套用到法语路径。博客及未注册的 CMS 页面仍使用通用 CMS 内容路由。
