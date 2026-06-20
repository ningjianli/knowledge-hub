# KnowledgeHub 部署指南

> 项目采用 Next.js 静态导出（`output: 'export'`），`out/` 目录包含可直接部署的纯静态文件。

---

## 方案一：Vercel（推荐，最简单）

Vercel 是 Next.js 官方平台，支持一键部署，自动 HTTPS，全球 CDN 加速。

### 步骤

1. **安装 Vercel CLI**（可选，也可用网页版）：

```bash
npm i -g vercel
```

2. **命令行部署**（在项目根目录执行）：

```bash
cd D:\Programs\projects\knowledge-hub
vercel --prod
```

3. **首次部署会提示**：
   - 登录/注册 Vercel 账号（可用 GitHub 账号）
   - 确认项目设置（直接回车使用默认）

4. **部署完成**后会获得一个类似 `https://knowledge-hub-xxx.vercel.app` 的域名。

### 自动部署（Git 集成）

1. 将项目推送到 GitHub：

```bash
cd D:\Programs\projects\knowledge-hub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/你的用户名/knowledge-hub.git
git push -u origin main
```

2. 在 [vercel.com](https://vercel.com) 导入该 GitHub 仓库
3. 选择 Framework Preset 为 **Next.js**
4. Build Command 保持默认 `next build`（Vercel 会自动识别 `output: 'export'`）
5. 每次 `git push` 自动触发重新部署

### 自定义域名

在 Vercel Dashboard → Project Settings → Domains 中添加你的域名，按提示配置 DNS 记录即可。

---

## 方案二：Netlify

Netlify 同样支持拖拽部署和 Git 自动部署，免费额度充足。

### 方式 A：拖拽部署（最快）

1. 将 `out/` 目录压缩为 `out.zip`
2. 打开 [netlify.com](https://netlify.com) → 登录 → 拖拽 `out.zip` 到上传区域
3. 部署完成，获得 `xxx.netlify.app` 域名

### 方式 B：Git 集成

1. 将项目推送到 GitHub（同上）
2. 在 [netlify.com](https://netlify.com) → Add new site → Import from GitHub
3. Build settings：
   - Build command: `npm run build`
   - Publish directory: `out`
4. 每次 `git push` 自动部署

### 配置说明（netlify.toml）

如需更精细控制，在项目根目录创建 `netlify.toml`：

```toml
[build]
  command = "npm run build"
  publish = "out"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## 方案三：GitHub Pages（完全免费，适合个人）

适合不想注册第三方平台的用户，直接用 GitHub 托管。

### 步骤

1. **创建 GitHub 仓库**：
   - 访问 [github.com/new](https://github.com/new)
   - 命名为 `knowledge-hub`，设为 Public

2. **推送代码**：

```bash
cd D:\Programs\projects\knowledge-hub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/你的用户名/knowledge-hub.git
git push -u origin main
```

3. **启用 GitHub Actions 自动部署**：

在项目根目录创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Setup Pages
        uses: actions/configure-pages@v4

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./out

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

4. **配置 GitHub Pages**：
   - 仓库 → Settings → Pages → Build and deployment → Source → GitHub Actions

5. 访问 `https://你的用户名.github.io/knowledge-hub/`

### 注意：basePath 配置

如果使用 GitHub Pages 的默认子路径（如 `/knowledge-hub/`），需要修改 `next.config.ts`：

```typescript
const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/knowledge-hub',  // ← 添加这行
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};
```

---

## 方案四：Cloudflare Pages（推荐，国内访问快）

Cloudflare 的全球 CDN 网络在国内访问速度较好，免费额度非常慷慨。

### 步骤

1. 将项目推送到 GitHub（同上）
2. 访问 [dash.cloudflare.com](https://dash.cloudflare.com) → Pages → Create a project
3. 连接 GitHub 仓库
4. Build settings：
   - Build command: `npm run build`
   - Build output directory: `out`
5. 保存并部署

### 自定义域名

在 Pages 项目的 Custom Domains 中添加你的域名，Cloudflare 会自动提供 SSL 证书。

---

## 方案五：国内部署（阿里云 OSS / 腾讯云 COS / 又拍云）

如果主要用户在国内，推荐以下方案：

### 阿里云 OSS + CDN

1. 创建阿里云 OSS Bucket（选择"标准存储"，地域选离你最近的）
2. 开启静态网站托管：
   - 默认首页：`index.html`
   - 默认 404 页：`404.html`
3. 上传 `out/` 目录下的所有文件到 OSS Bucket
4. 配置 CDN 加速域名，开启 HTTPS
5. 绑定自定义域名（如 `knowledge.yourdomain.com`）

### 腾讯云 COS + CDN

类似阿里云 OSS：
1. 创建 COS Bucket
2. 开启静态网站（默认首页 `index.html`）
3. 上传 `out/` 文件
4. 配置 CDN 加速

### 又拍云（最简单，适合小项目）

1. 注册又拍云，创建云存储服务
2. 选择"静态资源"场景
3. 直接上传 `out/` 目录
4. 绑定自定义域名并开启 HTTPS

---

## 方案六：自有服务器（Nginx）

如果你有自己的 VPS/云服务器：

### 1. 构建项目

```bash
cd /path/to/knowledge-hub
npm run build
```

### 2. 上传到服务器

```bash
# 使用 scp 或 rsync
scp -r out/* root@your-server-ip:/var/www/knowledgehub/
```

### 3. Nginx 配置

```nginx
server {
    listen 80;
    server_name knowledge.yourdomain.com;
    
    # 强制 HTTPS（配置 SSL 后启用）
    # return 301 https://$server_name$request_uri;

    root /var/www/knowledgehub;
    index index.html;

    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    # 前端路由支持（SPA fallback）
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 404 页面
    error_page 404 /404.html;
}

# HTTPS 配置（使用 Let's Encrypt 证书）
server {
    listen 443 ssl http2;
    server_name knowledge.yourdomain.com;
    
    root /var/www/knowledgehub;
    index index.html;

    ssl_certificate /etc/letsencrypt/live/knowledge.yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/knowledge.yourdomain.com/privkey.pem;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### 4. 重载 Nginx

```bash
sudo nginx -t
sudo systemctl reload nginx
```

---

## 方案七：Docker 部署

适合需要在容器环境运行的场景（如 Kubernetes）。

### 1. 创建 Dockerfile

```dockerfile
# 构建阶段
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# 运行阶段（使用 Nginx 提供静态文件）
FROM nginx:alpine
COPY --from=builder /app/out /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### 2. 创建 nginx.conf

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml;
}
```

### 3. 构建并运行

```bash
docker build -t knowledgehub .
docker run -d -p 3000:80 --name knowledgehub knowledgehub
```

访问 `http://localhost:3000`

---

## 部署对比表

| 平台 | 费用 | 国内速度 | 自定义域名 | 自动 HTTPS | 推荐场景 |
|------|------|----------|-----------|-----------|---------|
| **Vercel** | 免费 | ★★☆ | ✅ | ✅ | 国际用户、开发测试 |
| **Netlify** | 免费 | ★★☆ | ✅ | ✅ | 国际用户、个人项目 |
| **GitHub Pages** | 免费 | ★★☆ | ✅ | ✅ | 完全免费、开源展示 |
| **Cloudflare Pages** | 免费 | ★★★ | ✅ | ✅ | **国内用户推荐** |
| **阿里云 OSS** | 按量 | ★★★ | ✅ | ✅ | 企业国内部署 |
| **自有服务器** | 服务器费用 | 取决于服务器 | ✅ | 手动配置 | 已有服务器资源 |
| **Docker** | 取决于宿主 | 取决于宿主 | ✅ | 手动配置 | K8s/容器化环境 |

---

## 快速部署建议

### 最快上线（5 分钟）

```bash
# 方案 A：Vercel CLI（需要注册账号）
cd D:\Programs\projects\knowledge-hub
npx vercel --prod

# 方案 B：Netlify 拖拽（无需命令行）
# 压缩 out/ 文件夹，拖拽到 netlify.com
```

### 推荐的生产部署流程

```bash
# 1. 确保在 main 分支上
git checkout main

# 2. 确认内容更新
npm run build

# 3. 检查构建产物
ls out/index.html

# 4. 提交并推送
git add .
git commit -m "content: update articles"
git push origin main

# 5. Git 集成自动触发部署（Vercel/Netlify/Cloudflare 已配置）
```

---

## 部署后检查清单

- [ ] 首页 `/` 能正常访问
- [ ] 分类页 `/category/life/` 等能正常访问
- [ ] 文章页 `/article/001/` 等能正常访问
- [ ] 搜索页 `/search/` 能正常访问
- [ ] 深色模式切换正常工作
- [ ] 移动端导航正常展开
- [ ] 自定义域名已配置（如需）
- [ ] HTTPS 已启用（现代部署平台默认开启）
- [ ] 404 页面正常显示

---

## 常见问题

### Q: 部署后页面样式丢失？
A: 检查 `next.config.ts` 中是否配置了 `basePath`（GitHub Pages 子目录需要）。Vercel/Netlify 不需要 basePath。

### Q: 部署后图片不显示？
A: 检查 `next.config.ts` 中 `images.unoptimized: true` 已设置。当前项目中使用 SVG 占位符，实际图片需要替换为真实图片 URL。

### Q: 路由 404？
A: 确保部署平台支持 SPA fallback（回退到 `index.html`）。静态导出项目已生成 `index.html`，但刷新子页面时可能需要平台配置 rewrite 规则。

### Q: 如何更新内容？
A: 修改 `app/data/articles.ts` 中的文章数据 → `npm run build` → 重新部署。如果使用 Git 集成，只需 `git push` 即可自动部署。

---

*部署有任何问题，随时询问。*
