# Cloudflare Workers：部署 Headless WordPress 前端

**目标：** Workers 只接管 `www.mokopcb.com`。`cms.mokopcb.com` 继续指向现有 WordPress 主机。项目依赖动态 SSR、Cookie 草稿预览及服务端 POST 接口，不能用 Pages 静态导出，也不能只上传 `.next/static`。如果只需要 Cloudflare CDN 而不想适配 Workers，直接按 [Hostinger](./deploy-hostinger.md) 或 [Linux](./deploy-linux.md) 部署 Node 源站，再为 `www` 开启代理即可。

## 1. 在独立副本中适配

当前源码运行原生 Next.js 16.5，未内置 Workers 适配器。按 [Cloudflare 的 Next.js 指南](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/) 对现有应用使用 **vinext**。该方案仍为 beta；下列是迁移和验收步骤，不是已在线上验证的兼容性承诺。

在独立分支或项目副本中，使用 Node 22.18+ 和 npm，在包含 `package.json` 的目录执行：

```bash
npm ci
npx vinext check
```

重点检查 `src/proxy.ts`、动态 metadata、`cookies()`、`node:crypto` 和 `revalidateTag(tag, { expire: 0 })`。若有影响权限、索引或缓存正确性的阻断项，不要跳过它直接部署。可先选择原生 Node 方案。通过检查后：

```bash
npx vinext init
# 在向导中选择 Cloudflare Workers；审阅生成的 Vite、Wrangler 配置和依赖锁文件。
npm run build:vinext
```

**构建前先完成下一节的环境配置。** Windows PowerShell 可使用 `npm.cmd`、`npx.cmd`。不要把开发电脑上指向 localhost 的 `.env.local`、`.dev.vars` 或任何密钥打包上传。

## 2. 分开配置构建环境与 Worker 运行环境

先用独立预发布 Worker/域名（例如 `staging.mokopcb.com`）。构建进程的环境变量与 Worker 的运行时 Variables 都需提供下列**非秘密**值：

```dotenv
WORDPRESS_URL=https://cms.mokopcb.com
SITE_URL=https://staging.mokopcb.com
SITE_INDEXABLE=false
```

本机构建可用该副本独立的 `.env.local` 或 shell 环境；Workers Builds 使用项目的 Build variables。运行变量放在对应环境的 Wrangler `vars` 或部署平台配置，保证下次 CLI 部署不覆盖。检查生成的 Wrangler 配置具有 Node.js 兼容模式（`nodejs_compat`），兼容日期支持 `process.env` 从运行变量取值。不要用 Vite `define` 或 `NEXT_PUBLIC_` 把密钥内联进前端。

先登录账号，在没有生产域名流量的预发布 Worker 上部署；CLI 以适配器实际生成的配置为准：

```bash
npx wrangler login
npx @vinext/cloudflare deploy
```

在 Workers & Pages → 对应 Worker → Settings → Variables and Secrets 中添加 **Secret**，或用 `npx wrangler secret put WORDPRESS_INQUIRY_SECRET` 交互录入到同一个 Worker。询盘启用时才需该密钥。`WORDPRESS_WEBHOOK_SECRET` 初期留空，保持匿名数据实时回源；要启用缓存，先按适配器文档配置共享缓存/标签失效，在不同访问位置验证撤回后不再返回旧内容。不能用单次部署成功代替此测试。

## 3. 绑定正式域名，连接 CMS

1. 正式 Worker 配置 `SITE_URL=https://www.mokopcb.com`，先保持 `SITE_INDEXABLE=false`。在 Settings → Domains & Routes 添加 **Custom Domain** `www.mokopcb.com`，确认 DNS 和托管证书生效。不要添加覆盖 `cms` 的通配路由；不要将生产密钥复用到不可信的分支预览。
2. CMS 激活 [Headless 插件 ZIP](../wordpress/mokopcb-preview.zip) 1.3.0。`wp-config.php` 中 `HEADLESS_SITE_URL` 设为正式 `www`；可用 `HEADLESS_PREVIEW_URL` 指定独立预览 Worker（它自己的 `SITE_URL` 必须与浏览器访问地址一致）。启用询盘时 `HEADLESS_INQUIRY_SECRET` 对应前端询盘密钥；启用发布缓存时 `HEADLESS_WEBHOOK_SECRET` 对应前端缓存密钥。两种用途使用不同随机密钥，SMTP 只在 CMS 配置。
3. Cache Rules 不要全站 Cache Everything。绕过 `/preview/*`、`/api/*`、带预览 Cookie 的请求；`/_next/static/*` 与 `/media/*` 可尊重各自缓存头。不自行缓存 SSR HTML/RSC。只给 **CMS 主机**设置 `X-Robots-Tag: noindex`，包括静态文件；若 CMS 是 LiteSpeed，切换域名后清除旧 CMS 跳转缓存。

## 4. 验收与回滚

从带项目源码的运维机运行 `npm run verify:site`（指定本次目标的三个环境变量）。实际从后台点 View 和 Preview，确认草稿仅授权可读；验证 `www/media/...` 返回图片而非重定向；提交测试询盘，检查 CMS 记录和邮件。开启 webhook 时验证签名 POST 返回 204，立即撤回文章并查公开地址。

确认 CMS 的 noindex 头后才调整 WordPress 全站可见性、在正式环境设 `SITE_INDEXABLE=true` 并重新部署。设置 `CMS_STATIC_PATH` 和 `NOINDEX_PATH`，按 [上线终验](../README.md#一条命令验收) 运行 `npm run verify:site -- --launch`。失败时先保留 `noindex`，在 Deployments 回滚至前一 Worker 版本；若是首次切流则恢复先前域名绑定，并复核变量、绑定和 CMS 跳转目标（它们不一定随版本回滚）。
