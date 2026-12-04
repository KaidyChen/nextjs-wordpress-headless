# Hostinger hPanel：保留 WordPress，独立部署 Next.js

**目标：** 保留 `cms.mokopcb.com` 的 WordPress/LiteSpeed 网站，另外创建服务 `www.mokopcb.com` 的 **Node.js Web App**。不要把前端源码上传到 WordPress 的 `public_html`，也不要把 CMS 站点改名为 `www`。若购买的是自行管理的 VPS，改用 [Linux 指南](./deploy-linux.md)。

## 1. 创建应用并构建

1. 在 hPanel 的 Websites → **Create site → Web App** 创建独立应用。若账号没有此入口，先核对套餐、站点配额和 Node.js 支持，不要改用静态托管。参见 [Hostinger 官方部署指南](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/)。可先选临时域名联调。
2. 导入有权访问的私有仓库，或上传**源码 ZIP**。本项目即使还没建 Git 仓库也可用 ZIP；根目录应直接包含 `package.json`、`package-lock.json`、`next.config.ts`、`tsconfig.json`、`src/`。不要包含 `.env*` 真值、`.next`、`node_modules` 或 WordPress 配置。
3. 预设选择支持服务端的 **Next.js**，项目根为 `package.json` 所在目录，Node 选 **24.x** 或 **22.18+**。使用 npm 和锁文件安装（可设置时用 `npm ci`），构建 `npm run build`，包括 TypeScript 开发依赖。沿用 Next.js 服务端预设，不选 `out/`；如界面要求启动命令，使用 `npm run start`，让平台分配 `PORT`，不要写死本机端口。
4. **首次构建前**在应用 Environment variables 填入下列值；若自动构建已先触发，保存变量后 Redeploy。构建及运行均需读取配置。首次使用临时域名时，替换 `SITE_URL` 为该域名的实际 HTTPS 地址：

   ```dotenv
   WORDPRESS_URL=https://cms.mokopcb.com
   SITE_URL=https://www.mokopcb.com
   SITE_INDEXABLE=false
   ```

   启用联系页才添加 `WORDPRESS_INQUIRY_SECRET`；启用发布缓存才添加 `WORDPRESS_WEBHOOK_SECRET`，否则留空。用面板的服务端环境变量保存两份独立随机值，不加 `NEXT_PUBLIC_`。可选站点菜单等配置见 [.env.example](../.env.example)。

## 2. 绑定域名，切换编辑链接

- 在前端应用中连接 `www.mokopcb.com`，根据面板提示在**实际 DNS 提供商**设置 `www` 记录，等待 HTTPS 证书生效。不要改动 `cms` 记录。若 DNS 使用 Cloudflare，确认证书签发正常后用 Full (strict) 回源。切换后核对 `SITE_URL` 并重新部署，否则 canonical、表单来源检查和预览回跳可能仍用临时域名。
- 在 **CMS 站点**文件管理器中编辑 `wp-config.php`，于加载 `wp-settings.php` 前设置 `HEADLESS_SITE_URL` 为 `https://www.mokopcb.com`。只改原有定义，不重复添加，不更改 WordPress 自身地址。`HEADLESS_PREVIEW_URL` 默认继承；如果显式设置过 localhost，应改为可访问的部署或移除。插件至少使用仓库的 [1.3.0 ZIP](../wordpress/mokopcb-preview.zip)。
- CMS 对应的 `HEADLESS_INQUIRY_SECRET` 与前端询盘密钥相同；`HEADLESS_WEBHOOK_SECRET` 与前端缓存密钥相同。联系页用 `[headless_inquiry]`，SMTP 账号仅填在 WordPress 邮件插件。详细步骤见[项目说明](../README.md)。

## 3. LiteSpeed、索引与验收

1. 纯后台 CMS 建议关闭 LiteSpeed 的整页缓存；在 Toolbox → Purge 清 **LSCache**，尤其是域名切换前留下的 301/302。若 View 仍跳旧域名，用 `curl -I https://cms.mokopcb.com/hello-world/` 检查 `Location` 和 `X-LiteSpeed-Cache`。对象缓存与静态图片缓存无需一起关闭。
2. 在 **CMS 域名**设置 `X-Robots-Tag: noindex` 并检查实际上传文件响应。前端不要照抄此规则。前端 CDN 遵循静态资源缓存头，不缓存预览、POST、询盘或整站 HTML。前端默认无需 Redis。
3. 在部署机或本地将目标域名写入验收环境，运行 `npm run verify:site`。验证首页、文章、分类；后台 Preview 和无痕 404；`/media/...` 同域直接返回 `200 image/*`；测试询盘后台可见且收到邮件。若开启 webhook，更新文章时在应用日志确认 `/api/revalidate` 返回 204，并测试撤回。
4. CMS 全域 noindex 已验证后，再调整 WordPress 全站可见性，将**正式前端** `SITE_INDEXABLE=true` 并 Redeploy。按 [验收参数说明](../README.md#一条命令验收) 提供真实 `CMS_STATIC_PATH`、`NOINDEX_PATH` 后运行 `npm run verify:site -- --launch`。

**故障与回滚：** 构建失败先看 hPanel 的部署日志（Node 版本、项目根目录、域名变量）；启动后 502 再看运行日志和平台端口。保留上一个成功的源码 ZIP 或提交，可用相同平台设置重新部署。回滚时检查当前环境变量，不要把已对外的 CMS 跳转改回 localhost。
