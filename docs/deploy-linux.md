# 自建 Linux：Next.js + systemd + Nginx

适用于有 sudo 权限的 Ubuntu/Debian 服务器。CMS 可继续托管在 Hostinger；这里**只部署前端**。示例为单实例、域名 `www.mokopcb.com`。下列 Bash 命令在 Linux 服务器执行，不是在 Windows PowerShell 执行。

## 1. 运行环境、目录和配置

安装受支持的系统级 Node.js LTS（建议 24.x 或 22.18+）、npm、Nginx 和 Certbot 的 Nginx 插件。`command -v node` 确认二进制位置，下面假设 `/usr/bin/node`；不要依赖交互式 shell 的 nvm 路径启动服务。只开放所需的 SSH、80、443，不对公网开放 3000。

```bash
sudo useradd --system --create-home --home-dir /srv/mokopcb --shell /usr/sbin/nologin mokopcb
sudo install -d -o mokopcb -g mokopcb /srv/mokopcb/releases/v1
sudo install -d -m 0750 /etc/mokopcb
sudo install -m 0600 /dev/null /etc/mokopcb/frontend.env  # 仅首次创建，不要覆盖已有配置
sudoedit /etc/mokopcb/frontend.env
```

配置如下。不要使用 `export`，也不要复制开发电脑的 `.env.local`。可选密钥使用两份不同的随机十六进制值；没有启用对应功能则留空。

```dotenv
NODE_ENV=production
WORDPRESS_URL=https://cms.mokopcb.com
SITE_URL=https://www.mokopcb.com
SITE_INDEXABLE=false
WORDPRESS_INQUIRY_SECRET=
WORDPRESS_WEBHOOK_SECRET=
```

将经过审核的前端源码上传/检出到 `/srv/mokopcb/releases/v1`，使 `mokopcb` 用户可读写该发布目录。至少包括源码、项目配置、`package.json` 和锁文件，不带 Windows 的依赖或构建产物。在**非 root**身份下安装和构建。下面由 systemd 读仅 root 可读的环境文件，再以应用用户执行命令：

```bash
sudo systemd-run --wait --pipe --collect -p User=mokopcb \
  -p WorkingDirectory=/srv/mokopcb/releases/v1 \
  -p EnvironmentFile=/etc/mokopcb/frontend.env \
  /bin/sh -ec 'npm ci --include=dev && npm run build'
sudo ln -sfn /srv/mokopcb/releases/v1 /srv/mokopcb/current
```

## 2. 用 systemd 持久运行

创建 `/etc/systemd/system/mokopcb.service`（节点路径不同则替换）：

```ini
[Unit]
Description=MOKOPCB Next.js frontend
After=network-online.target
Wants=network-online.target

[Service]
User=mokopcb
Group=mokopcb
WorkingDirectory=/srv/mokopcb/current
EnvironmentFile=/etc/mokopcb/frontend.env
ExecStart=/usr/bin/node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3000
Restart=on-failure
RestartSec=3
NoNewPrivileges=true

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now mokopcb
curl -I http://127.0.0.1:3000/
sudo journalctl -u mokopcb -n 40 --no-pager
```

## 3. Nginx、DNS 与 HTTPS

将 `www` 的 A 记录指向服务器，有可用 IPv6 时才配置 AAAA；保留 `cms` 的原记录。创建 `/etc/nginx/sites-available/mokopcb`：

```nginx
server {
    listen 80;
    server_name www.mokopcb.com;
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_buffering off;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/mokopcb /etc/nginx/sites-enabled/mokopcb  # 首次
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d www.mokopcb.com --redirect
sudo certbot renew --dry-run
curl -I https://www.mokopcb.com/
```

若用 IPv6，同步配置 Nginx 的 IPv6 监听。若外层使用 Cloudflare，使用 Full (strict)，不要用 Flexible。保留原始 `Host`、`Origin`、Cookie 和签名请求头；不要在该 server 添加全站 `noindex` 或 `proxy_cache`。`/media/` 已由应用安全回源，不另设任意 URL 代理。默认实时回源；单机启用签名发布缓存无需 Redis，多实例需先解决标签失效同步。

## 4. CMS 联调、开放索引、回滚

- 安装 [Headless 插件 1.3.0](../wordpress/mokopcb-preview.zip)。前端 HTTPS 可访问后，CMS `wp-config.php` 中将 `HEADLESS_SITE_URL` 指向 `https://www.mokopcb.com`；`HEADLESS_PREVIEW_URL` 默认相同。询盘和缓存密钥分别与 `HEADLESS_INQUIRY_SECRET`、`HEADLESS_WEBHOOK_SECRET` 对齐。SMTP 仅在 CMS。清除 LiteSpeed 的旧跳转，预览与 API 不走整页缓存。
- 在 CMS 主机或 CDN 上为 **cms 域名**配置 noindex，包括原始上传文件；不要加到 `www/media/`。开放索引前实测 View、Preview、无痕预览 404、发文与撤回、图片 GET/HEAD、询盘保存与通知。在有项目源码的运维机设置目标域名和 `SITE_INDEXABLE=false`，运行 `npm run verify:site`。
- 正式开放索引时，先验证 CMS 响应头，再调整 WordPress 全站可见性，修改环境文件为 `SITE_INDEXABLE=true`，重新构建并重启服务。按 [上线终验](../README.md#一条命令验收) 指定 `CMS_STATIC_PATH`、`NOINDEX_PATH`，以正式环境值运行 `npm run verify:site -- --launch`。不要提交 CMS 的站点地图。
- **更新/回滚：** 每次在新的 `releases/<版本>` 中构建成功后再切 `current` 链接，执行 `sudo systemctl restart mokopcb`，检查 HTTPS 首页和日志。失败则将 `current` 指回上一份已验证发布并重启；不要在正在服务的 `.next` 目录上覆盖构建。密钥和域名保存在发布目录外，回滚时仍需核对兼容性。

参考：[Next.js 自托管指南](https://nextjs.org/docs/app/guides/self-hosting)。
