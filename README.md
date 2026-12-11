# 可复用的 WordPress Headless + Next.js 单站模板

Next.js App Router + TypeScript。WordPress 管理博客文章、页面的 SEO 和翻译关系；非博客定制页面的结构与正文由前端代码维护。访客请求只使用匿名 WPGraphQL，不向浏览器分发应用密码。多语言实施规则见[多语言框架迭代说明](./docs/multilingual-framework-v2.md)。

## 选择前端部署平台

- [Cloudflare Workers](./docs/deploy-cloudflare.md)：边缘运行，需要先验证 Workers 适配器；不是静态 Pages 部署。
- [Hostinger hPanel](./docs/deploy-hostinger.md)：新建独立的 Node.js Web App，不覆盖现有 WordPress；适合沿用当前主机管理方式。
- [自建 Linux](./docs/deploy-linux.md)：原生 Next.js + systemd + Nginx，适合需要自行控制进程、日志和发布的服务器。

## 本地运行（PowerShell）

```powershell
npm.cmd ci
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
# 首次复制后，先把 .env.local 中的 WORDPRESS_URL 改为自己的 CMS 域名。
npm.cmd run dev -- --hostname 127.0.0.1
```

用 `http://localhost:3000` 打开。建议 Node 22.18+。本项目已设置本机环境；复制模板到新项目时不要复制 `.env.local`、`.next` 或 `node_modules`。构建和运行均需设置 `WORDPRESS_URL`、`SITE_URL`；没有硬编码的生产域名回退。默认不缓存、不可索引。代理/CDN 不应自行缓存动态路由。

## 启用后台预览（需要 WordPress 管理权限）

1. 通过「插件 → 安装插件 → 上传插件」安装 [Headless 插件 ZIP](./wordpress/mokopcb-preview.zip)，然后从「已安装的插件」列表启用 **MOKOPCB Headless Preview**。若提示插件已存在，确认是该插件后选择替换。手动安装时将 ZIP 整体解压至 `wp-content/plugins`，不要只复制入口 PHP 文件。
2. 在 CMS 的 `wp-config.php` 中、加载 WordPress 之前加入：

   ```php
   define( 'HEADLESS_SITE_URL', 'http://localhost:3000' );
   ```

3. 在运行 Next.js 的电脑上登录后台，编辑页面，保存草稿并选择「预览 → 在新标签页中预览」。WordPress 检查该用户的编辑权限，向前端提交限时票据；前端服务器换取仅限该内容的 15 分钟会话，浏览器只持有 HttpOnly cookie。过期后重新点击后台预览。请保持 WordPress REST API 可用，且不要让代理缓存预览响应。
4. 保持预览标签页打开，修改并保存草稿；可见标签页每 5 秒刷新，也会在切回来时刷新。显示同一编辑者最近的服务器自动保存或正式保存，不读取尚未传到 WordPress 的键盘输入。其他管理员电脑需要各自启动本地服务，或换用共享的 HTTPS 测试域名。

**排查：升级后 View 和 Preview 都打不开。** 先用 `curl.exe -sI https://cms.mokopcb.com/hello-world/` 检查已发布文章的 `Location`。若指向 `www`，但 Next.js 仍只在本机运行，应在 CMS 的 `wp-config.php` 中把已有的 `HEADLESS_SITE_URL` 改回 `http://localhost:3000`。如果单独定义过 `HEADLESS_PREVIEW_URL`，也改为同一本地地址，或移除该定义使其继承公开地址。若新旧常量并存，`HEADLESS_SITE_URL` 优先，单改 `MOKOPCB_FRONTEND_URL` 无效。不要因配置询盘密钥而切换站点域名；只有正式前端已部署、DNS 和 HTTPS 验证通过后才使用下面的生产配置。修改后从 WordPress 后台重新点击预览，不要复用旧预览链接。

## 验收

- 从 1.0 升级：上传新版 ZIP，选择替换 **MOKOPCB Headless Preview**，保留现有 `MOKOPCB_FRONTEND_URL`。若启用了 LiteSpeed 或 CDN 页面缓存，清理 CMS 旧 HTML 缓存；勿缓存预览。无需修改 WordPress 地址或固定链接。
- **View** 是公开视图：打开已发布文章、页面或分类时，CMS 返回临时跳转到同路径前端，不再加载主题模板。草稿列表的 View 指向预计发布路径，尚未发布时应为 404；**Preview** 仍经 CMS 验权，可查看未发布或已发布内容的最近保存版本。分类和标签本身没有草稿状态。
- 分类、标签、文章格式和作者归档通过 WPGraphQL 在前端列出已发布文章，媒体详情页链接回原文件。后台、登录、REST、GraphQL 和上传文件仍在 CMS 域名。未实现模板的路径不会回退到 WordPress 主题。配置为 localhost 时，跳转仅适合本机测试；对外使用前换为 HTTPS 前端域名。

- 打开一个已发布的 WordPress URI，查看**网页源代码**：正文、标题、canonical、robots 和分享标签应出现在 HTML 中。文章和页面的 SEO 来自 WPGraphQL Yoast；文章列表首页读取 Yoast 的 `get_head` 接口。指向 CMS 的 canonical 改指前端；显式外部 canonical 保留。
- 当前 CMS 的「建议搜索引擎不索引」会让 Yoast 返回 `noindex`。前端尊重它，不会擅自输出 `index`。正式开放索引前，需先为 CMS 域名单独配置 `X-Robots-Tag: noindex`，再调整 WordPress 全站可见性并核对前端输出；不要将该响应头加到前端域名。
- 私密窗口访问草稿公开 URI 或复制的 `/preview/数字ID` 应返回 404；后台授权预览才显示内容。发布后用私密窗口重新加载公开 URI，应返回 200；撤回为草稿后应再次返回 404。
- 本地自动化：`npm.cmd run build` 后运行 `node --test tests\preview.test.mjs`。测试使用独立的模拟 CMS 和临时监听端口，不会修改远程站点；不能代替上述 WordPress 后台验收。

## 新项目配置与复用

### MOKOPCB 首页模板

`MOKOPCB_HOMEPAGE=true` 启用前端固定内容的项目首页和响应式主导航；首页区块不读取 ACF，Logo 使用 CMS 媒体路径，菜单从 WordPress 的 `HEADLESS_PRIMARY` 位置读取，暂不生成页脚。菜单中 `#` 不是有效的目标地址，请在后台配置实际链接。

Latest Blog 最多显示 3 篇已发布文章。设置 `MOKOPCB_BLOG_CATEGORY_SLUG`；法语首页可单独设置 `MOKOPCB_BLOG_CATEGORY_SLUG_FR`。未配置或该分类没有文章时不显示首页博客区块。首页视觉/文案通过前端代码管理；WordPress 仍负责站点导航、文章和 Yoast SEO。生产部署需设置 `MOKOPCB_HOMEPAGE=true` 并包含 `public/home` 的静态素材。

首页的 WordPress 草稿仍通过通用安全预览流程查看草稿标题和正文；它不会把尚未保存的浏览器输入或首页静态文案变成 CMS 内容。不要把草稿内容通过公开 GraphQL 查询发布。

1. 安装 WordPress、WPGraphQL、Yoast SEO 和 WPGraphQL Yoast SEO Addon；使用可读的固定链接。安装本仓库插件 **1.4.0**。GraphQL 必须可由前端服务器匿名读取已发布内容，不要给公开查询配置管理员凭据。
2. 从 [.env.example](./.env.example) 创建新项目的独立配置。只填写域名源（无路径、查询参数或凭据）。调试时 `SITE_URL=http://localhost:3000`、`SITE_INDEXABLE=false`。例如 MOKOPCB 正式站的 `WORDPRESS_URL=https://cms.mokopcb.com`、`SITE_URL=https://www.mokopcb.com`。不要把线上配置提交到模板。
3. CMS 用 `HEADLESS_SITE_URL` 配置公开 View 地址；旧 `MOKOPCB_FRONTEND_URL` 仍兼容。可选 `HEADLESS_PREVIEW_URL` 单独指定预览部署，默认等于公开地址。每个部署的 `SITE_URL` 必须是它自己的访问地址，预览部署始终设置 `SITE_INDEXABLE=false`。不要更改 WordPress 自身的 Home/Site URL。
4. 可选 `CMS_SITE_CHROME=true`：从 WordPress 读取站点名、主题 Logo 和菜单，预览与公开页共用布局。英语使用 `CMS_PRIMARY_MENU`、`CMS_FOOTER_MENU`；法语使用 `CMS_PRIMARY_MENU_FR`、`CMS_FOOTER_MENU_FR`。各语言菜单需分配到公开的主题位置，单菜单最多 100 项。默认关闭，不改变现有页面样式。
5. 项目特有的 ACF 字段组应导出版本化，在 WPGraphQL 开启 **Show in GraphQL**。[查询层](./src/lib/wordpress.ts) 定义类型和 fragment，[公开路由](./src/app/[[...slug]]/page.tsx) 选择展示组件；增加 CPT 时也需更新[站点地图集合](./src/app/sitemap.ts)。预览目前读取标题和渲染后的正文；**新增独立 ACF 模板时**，在已鉴权的 `read` 回调显式映射所需字段，并让两条路由使用同一组件。不要通配导出所有自定义字段。

## 上线顺序：只让正式前端参与索引

1. **先保护 CMS 主机。** 插件为 WordPress 响应发出 `X-Robots-Tag: noindex, nofollow`；PHP 无法覆盖静态文件和 CDN 命中。必须在主机或 CDN 以 **CMS 主机名** 匹配响应头，覆盖 HTML、30x、REST、GraphQL、PDF、图片和错误页。清理旧缓存，检查真实静态文件。不应将该规则配置在前端或所有子域名上。

   Apache/LiteSpeed 示例（仅 CMS 虚拟主机或独立文档根，需支持 `mod_headers`）：

   ```apache
   Header always set X-Robots-Tag "noindex, nofollow"
   ```

   Nginx 示例（仅 CMS `server`，在另有 `add_header` 的子 `location` 中也要配置）：

   ```nginx
   add_header X-Robots-Tag "noindex, nofollow" always;
   ```

2. **验证 CMS 后再开放 www。** 检查 CMS 的 `robots.txt` 没有整站 `Disallow: /` 遮挡 noindex；插件提供允许读取的虚拟 robots，物理文件或 CDN 规则优先时需在主机处理。验证 CMS 的重定向、API、静态文件均有 noindex 后，才取消 WordPress「建议搜索引擎不索引」。在正式 Next.js 显式设置 `SITE_INDEXABLE=true`，重新部署。单页 Yoast `noindex` 和外部 canonical 仍受尊重。`robots.txt` 不是访问控制；已收录 URL 的移除取决于重新抓取，必要时使用搜索引擎移除工具。
3. **只提交前端 `/sitemap.xml`**。生产地图按游标查询公开文章、页面、分类、标签、格式、作者及媒体，排除 noindex、非自身 canonical、预览和重复项；测试部署返回空地图，不在 robots 宣告。单文件上限 50,000 URL，超限会明确报错，需拆分。正式域名和跳转验证无误后，可在 CMS 设置 `define( 'HEADLESS_PERMANENT_REDIRECTS', true );`，已发布内容改用 301，草稿预览保持临时。
4. **媒体策略。** WordPress 继续管理原图，Next.js 将本站 CMS 的 `/wp-content/uploads/` 图片映射到 `SITE_URL/media/`，由前端直接返回图片，不做浏览器重定向。该路径保留给图片使用；无需迁移文件或修改媒体库。正文及预览的 `src`、`srcset`、图片链接、站点 Logo 和 Yoast 分享图会自动转换。自定义 ACF 组件用 [mediaUrl](./src/lib/media.ts) 处理图片字段；第三方 URL 保持原样。

   回源仅支持公开的 WebP、AVIF、JPEG、PNG、GIF 和 ICO。不转发浏览器凭据、查询参数或回源重定向；SVG、PDF 等不在映射范围内。CMS 原地址仍应有 `noindex`，前端只在可索引的正式域名上不附加此限制。不要让 CDN 把 CMS 的 `X-Robots-Tag` 复制到前端。草稿中引用的公开媒体并非私密文件，机密附件需独立鉴权。

   上线验收：用 `curl -I https://www.mokopcb.com/media/2026/12/Turnkey-PCB-Assembly.webp` 检查 `200`、`Content-Type: image/webp`、无 `Location` 和 `noindex`；本地/测试环境出现 `noindex` 是预期。公开页面源代码应包含前端媒体地址。

## 可选的发布缓存

以下步骤用于 **www 正式前端已部署、CMS 已启用本仓库插件 1.2.0 或更高版本** 的场景。仅在本机开发时保持默认不缓存即可：远程 CMS 不能用 `localhost` 通知开发机。此配置不需要 WordPress 应用密码，也不改变搜索引擎索引设置。

### 1. 生成一份共享密钥

在自己的 Windows PowerShell 执行一次（需 Node.js）：

```powershell
node -p "require('node:crypto').randomBytes(32).toString('hex')" | Set-Clipboard
```

剪贴板中会得到 64 个十六进制字符。把它保存到密码管理器，以下两处粘贴**同一个值**，不要重新生成，也不要复制首尾空格。每个站点独立使用一份，不要把密钥发到聊天、工单或 Git 仓库。

### 2. 配置 Next.js 正式部署（两种方式选一种）

- **托管平台**：进入该前端项目的 **Settings → Environment Variables**（或主机面板的 Node.js 应用环境变量），选择 **Production**。新增名称 `WORDPRESS_WEBHOOK_SECRET`，值直接粘贴密钥，不加引号；如有 Sensitive/Secret 选项则开启。同一环境确认 `SITE_URL=https://www.mokopcb.com`、`WORDPRESS_URL=https://cms.mokopcb.com`。保存后重新部署生产版本，让新的服务进程读取变量。
- **自托管 `next start`**：在**正式前端服务器**的 Next.js 项目根目录（与 `package.json` 同级，不是 `public`）创建或编辑 `.env.production.local`，字段如下。把占位符替换为实际密钥，限制文件仅部署/服务账号可读；确保进程管理器没有设置同名旧值，再按现有流程重新构建并重启服务。

  ```dotenv
  WORDPRESS_URL=https://cms.mokopcb.com
  SITE_URL=https://www.mokopcb.com
  WORDPRESS_WEBHOOK_SECRET=<粘贴同一份64字符密钥>
  ```

不要加 `NEXT_PUBLIC_` 前缀，不要把真实值填到 `.env.example`。只改开发电脑上的 `.env.local` 不会影响正式部署。

### 3. 配置 WordPress 正式站

在主机面板的文件管理器中选择 **cms.mokopcb.com**，找到实际使用的 `wp-config.php`。先做私有备份（不要把 `.bak` 留在公开网站目录），再在现有 `<?php` 内、加载 `wp-settings.php` 的 `require_once` **之前**加入以下两行：

```php
define( 'HEADLESS_SITE_URL', 'https://www.mokopcb.com' );
define( 'HEADLESS_WEBHOOK_SECRET', '<粘贴同一份64字符密钥>' );
```

若常量已存在，**修改原行，不要重复定义**。保留 PHP 单引号，仅替换引号内的值。`HEADLESS_SITE_URL` 填前端域名，不填 CMS 域名、`localhost` 或 `/api/revalidate`；插件会自动拼接接口路径。不要更改 WordPress 后台「设置 → 常规」里的站点地址。若已单独配置 `HEADLESS_PREVIEW_URL`，它不影响缓存通知。保存后可用 `Set-Clipboard -Value ' '` 清空当前剪贴板。

### 4. 验证发布通知，而不是只等缓存过期

先用无痕窗口打开正式站的一条测试文章，让旧内容进入缓存；随后在 WordPress 修改该文章标题并点击「更新」。检查**前端访问日志**：来自 CMS 的 `POST /api/revalidate` 应返回 **204**，无响应正文。立即刷新公开页面，应看到新标题，不必等待 60 秒。不要用浏览器地址栏测试该接口：地址栏发送的是 GET，不是插件发送的签名 POST。

若不生效，先检查 WordPress 的 PHP 错误日志是否有 `Headless: public cache invalidation failed`，再对照前端访问日志：**404** 通常是密钥未加载或路由未部署；**403** 检查两端密钥是否完全相同、服务器时差是否超过 60 秒，以及 CDN/WAF 是否拦截；**没有请求**则检查插件版本、CMS 常量、CMS 到正式前端的 HTTPS 连通性。CDN 不应缓存或重定向此 POST。排查时不要打印密钥。

启用后，匿名数据查询按标签缓存 60 秒；保存、撤回、删除文章及修改分类等操作在请求结束时合并为一次 HMAC 签名通知，使内容、列表和地图数据失效，包括旧 slug。通知失败记录到 WordPress 错误日志，由短 TTL 兜底；草稿接口始终 `no-store`。多实例生产部署需共享 Next.js Data Cache/失效通知。无法保证通知可达或撤回必须立即生效时，保持默认不缓存。

## 联系页询盘（插件 1.3.0 起）

1. 上传并替换 [插件 ZIP](./wordpress/mokopcb-preview.zip)，同时部署新版 Next.js。使用上述 PowerShell 随机密钥命令**另生成一份**密钥，不复用缓存密钥。前端服务端环境设 `WORDPRESS_INQUIRY_SECRET`；本机联调可放 `.env.local`，重启 Next.js；生产托管平台保存后重新部署。在 CMS 的 `wp-config.php` 加载 WordPress 之前设置同值：

   ```php
   define( 'HEADLESS_INQUIRY_SECRET', '<粘贴同一份独立的64字符随机密钥>' );
   ```

2. 在联系页面正文末尾添加 WordPress **短代码**区块，内容为 `[headless_inquiry]`。前端在正文末尾渲染一份表单（姓名、邮箱、可选公司、留言）。草稿预览可查看布局但不会提交。未加短代码的页面不变。
3. 通知设置：WordPress「设置 → 常规 → 询盘通知收件人」填写销售邮箱；不填则使用站点管理邮箱。选择 **WP Mail SMTP 或 FluentSMTP 其中一个**，在 WordPress 后台配置并使用它的测试邮件功能。From 用该服务商验证的发件地址；访客邮箱只作为 Reply-To。Next.js 不需要任何 SMTP 配置，也不负责发信。
4. 验收：在已发布联系页用测试信息提交一次，确认收到成功提示、后台「询盘」出现私密记录、销售邮箱收到通知且回复地址正确。仅具有 `manage_options` 权限的管理员可查看详情。通知失败不会删除记录或让访客重复提交；列表显示「待处理」，排查 SMTP 后进入详情点击「重新发送通知」。「已提交」表示 `wp_mail()` 接受请求，不保证送达，请结合邮件插件日志核对。
5. 防垃圾：前端校验来源、字段长度、请求体大小和蜜罐；CMS 校验 60 秒内的 HMAC 签名，并按邮箱限制两分钟一次。`POST /api/inquiries` 和 CMS 的 `POST /wp-json/mokopcb/v1/inquiries` 均不得被 CDN 缓存。高流量站另在前端 CDN/WAF 为提交路径启用按来源 IP 的速率限制；基础过滤不是验证码。按业务保留期限清理询盘及邮件日志，不将真实客户内容用于测试。

## 一条命令验收

```powershell
npm.cmd run verify:site
```

默认只读检查当前部署的首页、canonical、robots、地图和匿名预览。生产上线终验：在已配置正式域名与 `SITE_INDEXABLE=true` 的环境中，指定真实存在的 CMS 静态文件和一条在 Yoast 标为 noindex 的已发布前端路径（使用最终 URL 的路径，不要填重定向路径）。

```powershell
$env:CMS_STATIC_PATH = '/wp-includes/images/blank.gif'
$env:NOINDEX_PATH = '/your-noindex-page'
npm.cmd run verify:site -- --launch
```

失败返回非零退出码；不会自动发布、修改 robots 或改变线上设置。发布/撤回、签名通知、游标分页、地图排除规则与草稿权限的本地回归：`npm.cmd run build` 后执行 `npm.cmd test`。
