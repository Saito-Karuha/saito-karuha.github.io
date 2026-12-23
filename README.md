# 狩ルハ · karuha

Tingyu Li 的个人主页。用 Astro 生成静态网站，包含英文个人介绍、Research、中英文 Blog 和 Garden。无需数据库或常驻服务器。

[主页](https://saito-karuha.github.io/) · [Research](https://saito-karuha.github.io/research/) · [Blog](https://saito-karuha.github.io/blog/) · [Garden](https://saito-karuha.github.io/garden/) · [部署记录](https://github.com/Saito-Karuha/saito-karuha.github.io/actions/workflows/pages.yml)

**维护入口：[维护手册](docs/maintenance.md) · [给接手 Agent 的说明](AGENTS.md)。**

## 换一台电脑

安装 Git、Node.js 24 LTS（含 npm）。克隆的是账号主页仓库，不是 Lily。

```bash
git clone https://github.com/Saito-Karuha/saito-karuha.github.io.git
cd saito-karuha.github.io
npm ci
npm run dev
```

打开终端显示的本地地址，通常是 `http://localhost:4321/`。先用 `Ctrl+C` 停止开发服务，再检查生产版本：

```bash
npm run build
npm run preview
```

`npm run build` 会校验基础路由、站内根路径链接和锚点，拒绝 PDF、简历路径、根目录 CNAME 和 `/Lily/`。线上只使用 `dist/`，不要手动修改或提交这个目录。

## 从哪里改

| 想做的事 | 文件 / 入口 |
| --- | --- |
| 更新首页介绍、兴趣和 What’s New | [src/pages/index.astro](src/pages/index.astro) |
| 更新个人账号链接 | [src/components/ProfileLinks.astro](src/components/ProfileLinks.astro) |
| 更新学术简介 | [src/pages/research.astro](src/pages/research.astro) |
| 新增论文或实习 | [src/data/research.ts](src/data/research.ts) |
| 写一篇 Blog | 在 [src/pages/blog/](src/pages/blog/) 下新建 `.md` |
| 更新独立 HTML 文章（RecurSearch） | [公开页面](public/blog/recursearch/index.html) 和 [列表信息](src/data/writing.ts) |
| 添加笔记、书或照片 | 在 [src/pages/garden/](src/pages/garden/) 的 `notes/`、`bookshelf/` 或 `gallery/` 下新建 `.md` |
| 调整排版、导航或页脚 | [site.css](src/styles/site.css) 和 [Layout.astro](src/layouts/Layout.astro) |
| 更换图片 | [public/art/](public/art/)；只放允许公开的处理版，保留来源和授权记录 |

## 发布约定

向 `main` 合并修改触发 [GitHub Actions](.github/workflows/pages.yml)。PR 只构建，不发布。发布后查看对应提交的工作流和线上页面，不要把本地构建成功当成上线成功。`/Lily/index.html` 来自 [独立项目](https://github.com/Saito-Karuha/Lily)，不要在这里复制、改写或重定向它。

**不上传 CV；不提交原图、设计稿、草稿、私密联系方式或本机配置。** 公开仓库里的历史也可见，`.gitignore` 不能阻止 Astro 把 `public/` 里的文件复制到站点。维护手册提供可复制的内容模板、检查和回滚步骤。
