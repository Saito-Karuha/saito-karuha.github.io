# 狩ルハ · 网站维护手册

写给换电脑后的 karuha，也写给第一次接手这个仓库的 Agent。站点源码、公开图片、依赖锁文件和工作流都在仓库里。维护不需要原始插画、旧电脑上的 CV 或上次的对话。

[换设备](#setup) · [文案和研究](#research) · [博客和花园](#writing) · [设计约定](#design) · [检查与发布](#publish) · [排错与回退](#recovery)

<a id="setup"></a>
## 1. 换设备，或在另一台机器上接续工作

安装 Git 与 Node.js 24 LTS（带 npm）。已有 nvm 时，在项目根目录运行 `nvm install` 读取 `.nvmrc`。如果只想本地预览公开源码，不需要任何 GitHub 密钥。

```bash
git clone https://github.com/Saito-Karuha/saito-karuha.github.io.git
cd saito-karuha.github.io
node -v
npm ci
npm run dev
```

使用终端显示的地址，通常是 `http://localhost:4321/`。不要直接双击 `dist/index.html`，站内链接和资源都以 `/` 开头。停止开发服务用 `Ctrl+C`。

已有仓库时，先检查未保存的改动。**工作区干净**时再同步并为本次编辑开分支：

```bash
git status --short --branch
git switch main
git pull --ff-only
git switch -c content/autumn-notes
```

分支名换成本次任务的名字。若有别的设备或 Agent 未合并的分支，先核对 PR，不要在旧 `main` 上覆盖新内容。锁文件变化后重新 `npm ci`，不要从别的机器复制 `node_modules/`。普通内容修改不升级依赖。

发布需要 GitHub 写权限。可使用 GitHub Desktop，或安装官方 GitHub CLI 后用浏览器授权：

```bash
gh auth login --hostname github.com --web --git-protocol https
gh api user --jq .login
git remote -v
```

如果终端停在 `Authenticate Git with your GitHub credentials? (Y/n)`，需要先在能交互的终端按回车，浏览器授权才会开始。若侧栏无法输入，在自己电脑的系统终端运行上面的登录命令，在 [GitHub 设备验证页](https://github.com/login/device) 输入本机刚显示的一次性验证码。不要将验证码或令牌发给任何人。如果已经操作过，先看 `gh api user --jq .login` 是否已成功，不要同时授权两次。

确认远端为 `Saito-Karuha/saito-karuha.github.io`。若要编辑 `.github/workflows/` 且 GitHub 拒绝该权限，另执行 `gh auth refresh -h github.com -s workflow`。在新设备首次提交前，用 `git config --get user.name` 和 `git config --get user.email` 确认署名。需要隐藏常用邮箱时，从 GitHub 的 Settings → Emails 复制自己的 no-reply 地址，在此仓库用 `git config --local user.email "你的 no-reply 地址"` 设置，别把密码或令牌写进文件。

<a id="research"></a>
## 2. 改简介、论文与实习

### 个人介绍

- [首页](../src/pages/index.astro)：改 `.about` 的两段英文和 `.interests` 的单行兴趣。学籍或实习变化时同步更新 `description`。首页只用 `karuha`，包括描述和页脚；学术署名 `Tingyu Li` 放在 Research。简介使用纯文字，不给学校、方向等词加链接。动态里的作品名称可以链接到对应文章。
- [个人账号](../src/components/ProfileLinks.astro)：入口放在昵称旁，窄屏排在昵称下方。更新地址时检查目标账号，给纯图标保留 `aria-label` 和 `title`。小红书的白色字标取自 [Simple Icons](https://github.com/simple-icons/simple-icons/blob/develop/icons/xiaohongshu.svg)，配本地绘制的圆角底。
- **What’s New**：在首页的 `.news` 列表最前面加一条 `<li>`，日期同时更新 `<time datetime="YYYY-MM-DD">` 和可见的英文日期。这里只记已发生的事；不代替文章发布，下方 Latest posts 仍由 Blog 自动生成。
- [Research](../src/pages/research.astro)：改 `.bio` 中的研究问题、现在与过去的方向，学校变化时也检查学校链接。首页写简短背景，Research 写具体研究内容；缩写首次出现解释即可。
- [公共布局](../src/layouts/Layout.astro)：站名、导航、页脚和标题规则。年份构建时生成，跨年后一次构建即可更新。不要为改一段简介而复制整个页面。

### 增加一篇论文

编辑 [src/data/research.ts](../src/data/research.ts) 中的 `publications` 数组。**按想展示的顺序排列，通常最新在前，没有自动排序。** 复制下面对象放到数组开头并替换所有示例值：

```ts
{
  venue: '会议简称 年份',
  title: '论文正式英文标题',
  role: 'First author',
  arxiv: 'YYMM.NNNNN',
},
```

`arxiv` 只填数字编号，页面会拼接 `https://arxiv.org/abs/`。角色以真实贡献为准。没有 arXiv 号时不要伪造：先在 `research.astro` 把链接改为按字段条件渲染，再添加真实的官方链接。只列主人确认公开的工作；未录用不写成已录用，不根据旧 CV 恢复过期投稿记录。预览 `/research/#publications` 并点击论文标题下的链接。

### 增加或结束一段实习

同一文件的 `internships` 数组控制实习顺序，每项结构如下：

```ts
{
  institution: '机构英文全称',
  lab: '实验室或研究组',
  dates: 'Oct 2026 – Present',
  topic: '简短的英文研究方向',
  advisor: '导师英文名',
  url: 'https://example.org/',
},
```

主标题中的竖线和 `Advisor:` 由模板生成，不要写进数据。导师主页需核对姓名与机构，避免同名误链。两段实习可同时为 `Present`，结束时只改对应的 `dates` 并核对首页时态。上面的示例值均不是待发布内容。

<a id="writing"></a>
## 3. 发 Blog，或给 Garden 添内容

选择目录，新建 **小写英文、数字与短横线** 命名的 `.md` 文件。目录不存在时直接创建。路径就是永久链接，已分享的文章尽量不要改名。不要把页面命名为 `index.md`，它会与目录首页冲突。

| 用途 | 示例文件 | 生成网址 |
| --- | --- | --- |
| Blog 完整文章 | `src/pages/blog/autumn-notes.md` | `/blog/autumn-notes/` |
| Notes 短想法 | `src/pages/garden/notes/reading.md` | `/garden/notes/reading/` |
| Bookshelf 阅读记录 | `src/pages/garden/bookshelf/a-book.md` | `/garden/bookshelf/a-book/` |
| Gallery 相册 | `src/pages/garden/gallery/a-trip.md` | `/garden/gallery/a-trip/` |

**博客模板**（第一行就写 `---`）：

```md
---
layout: ../../layouts/Entry.astro
title: "一篇文章的标题"
date: "2026-12-14"
lang: zh-CN
category: Life
---

这里是正文。页面会自动显示标题和日期。

## 一个小节

支持普通 Markdown、链接、图片和代码块。
```

**Garden 模板**（比 Blog 深一层，`layout` 多一个 `../`）：

```md
---
layout: ../../../layouts/Entry.astro
title: "一次旅行"
date: "2026-12-14"
lang: zh-CN
---

![站台上的秋色](/art/platform.webp)
```

- 日期使用带引号的 `YYYY-MM-DD`，每篇按实际日期填写。`lang` 用 `zh-CN` 或 `en`，英文可省略。`category` 可选，只是列表标签，例如 `Research`、`Life`，不是路径。正文从二级标题开始。
- [writing.ts](../src/data/writing.ts) 在构建时收集上述目录的 `.md`，按日期倒序排列。首页只取最近 3 篇 Blog，没有文章时隐藏整块。Garden 按文件夹归类，不混进 Blog。增加日常内容不需要注册路由、手改 HTML 列表或调整高度。
- 新照片先压缩并移除不希望公开的定位信息，放在 `public/photos/`，正文写 `![描述](/photos/name.webp)`，路径不含 `public`。同时提交图片和 Markdown。确认图片可公开使用，记录原作者和来源；不把本机绝对路径写进正文。
- `src/pages/` 里的 Markdown 会成为公开页面。**未来日期不是定时发布，`draft: true` 也不会隐藏文章。** 草稿留在仓库之外。仓库公开时，没合并的分支也不能当私密笔记本。
- 默认是 Astro Markdown，不假设已经配置公式、评论、全文搜索或 MDX。文章布局见 [Entry.astro](../src/layouts/Entry.astro)，列表样式见 [Entries.astro](../src/components/Entries.astro)。

### 独立 HTML 研究博文

[RecurSearch](../public/blog/recursearch/index.html) 自带双语切换和交互图表，直接由 `public/blog/recursearch/index.html` 发布到 `/blog/recursearch/`，不套用 Markdown 布局。更新这篇文章时替换该公开文件，并核对 [writing.ts](../src/data/writing.ts) 里的 `recurSearch` 标题和日期，以及首页 `.news` 的可见日期与文案。原稿的 `noindex, nofollow` 仅请求搜索引擎不收录，不会阻止公开访问。不要在相同路径再创建 Markdown 文章。

同类独立文章需明确登记在 `writing.ts` 的 `posts` 第二个参数中，才能与 Markdown 文章一起按日期排序、进入 Blog 和首页最近三篇。普通 `.md` 文章依旧自动收录，不用登记。发布前检查 HTML 内嵌内容、资源和脚本都可公开，实际测试语言切换、图表和锚点。

<a id="design"></a>
## 4. 设计意图

首页是可以坐下来读的个人主页。保留晴朗的秋日站台、银杏、明信片和手绘细节，但不让大图、大字和大段留白把正文挤出首屏。宽屏下希望简介、兴趣和近况都能直接读到。学术访客通过导航访问 `/research/`。英文介绍保持克制、准确，不写情绪化自白。没有全站中英文开关，文章按作者习惯选语言。

| 位置 | 保留什么 | 修改入口 |
| --- | --- | --- |
| 整体 | 纸白 `#fffefa`、墨黑 `#161614`、链接蓝 `#245b78`，黄叶只作点缀；主体最大宽度 `56rem` | [site.css](../src/styles/site.css) |
| 排版 | 正文和标题优先本地 Source Serif 4，宽屏正文 17px；导航、日期等辅助信息用系统无衬线字体，文章保留更宽松的行距 | [布局及字体导入](../src/layouts/Layout.astro) |
| 首页 | 站台横幅、向正文倾斜的灯塔明信片与邮戳；手绘银杏只在进入时飘过一次 | [首页的局部样式](../src/pages/index.astro)、[公开图片](../public/art/) |
| Garden | Notes、Bookshelf、Gallery 三个图标只保留英文名称 | [GardenNav](../src/components/GardenNav.astro)、[Garden](../src/pages/garden/index.astro) |
| Research | 无大横幅；强调会议、标题、研究组和导师；窄屏日期独占一行 | [Research](../src/pages/research.astro) |
| 页脚 | 点击 `ka · ru · ha` 交换首尾音节；保留键盘操作和减少动态效果偏好 | [Layout](../src/layouts/Layout.astro) |

站台和灯塔是已有插画的处理版，仓库不包含未裁切原件，也不表示第三方插画可自由转载。换图时同步修改 `alt`、宽高和手机裁切。正文坚持普通文档流，可无限向下增长，不用固定高度或整页 `overflow: hidden`。避免引入沉重动效、整屏卡片和无实际用途的栏目。

<a id="publish"></a>
## 5. 从本地修改到线上

### 本地验证

```bash
npm run build
npm run preview
```

构建后 [检查脚本](../scripts/check-site.mjs) 会检查四个必需页面、静态 HTML 中双引号的站内根路径链接和锚点，并拒绝 PDF、简历路径、根 `CNAME` 及 `Lily/` 目录。它不会检查外部站点、图片中的个人信息或所有 Markdown 语义。若需链接论文 PDF，优先使用外部官方地址，不把文件放进本站。

1. 预览 `/`、`/blog/`、`/garden/`、`/research/` 和变动内容的永久链接。新文章在列表、标题、日期和分类上都应正确。
2. 在桌面和约 375px 宽的手机视图滚到页尾，检查没有横向溢出、断图或遮挡；用键盘检查导航。点击新增导师或论文链接，确认不是同名对象。
3. 用 `git status --short` 查看是否带入无关文件。只暂存任务所需路径。旧简历、源图片、个人配置、设计稿、草稿以及凭据都不能上传。忽略规则不是访问权限，也不阻止 `public/` 被复制进 `dist/`。

### 日常发布示例

以添加一篇 Blog 为例，下面的路径、分支和提交说明均换成实际值。执行这些步骤意味着要把内容发送到 GitHub；Agent 需得到主人授权。

```bash
git add -- src/pages/blog/autumn-notes.md
git diff --cached --check
git diff --cached --stat
git diff --cached
git commit -m "Add autumn field notes"
git push -u origin content/autumn-notes
gh pr create --base main --title "Add autumn field notes" --body "Checked the article and blog list locally."
```

确认 PR 的 `build` 通过后再合并。`main` 收到推送时，[pages.yml](../.github/workflows/pages.yml) 用 Node 24 和锁文件重新安装、构建、检查，只上传 `dist/` 给 GitHub Pages。PR 不会触发线上部署；仅推送到普通分支也不会更新主站。工作流使用 GitHub 自动提供的身份，不需要在代码中保存部署令牌。

**验收**：打开 [Actions](https://github.com/Saito-Karuha/saito-karuha.github.io/actions/workflows/pages.yml)，确认相同 commit 的 `build` 与 `deploy` 都成功。再访问 [个人主页](https://saito-karuha.github.io/) 和变动页面，刷新核对正文与图片。涉及路径或工作流时也打开 [Lily](https://saito-karuha.github.io/Lily/index.html)。不要仅凭 HTTP 200 或绿色构建图标判断发布成功。

### 为什么 Lily 不用迁移

`Saito-Karuha/saito-karuha.github.io` 是账号根站，`Saito-Karuha/Lily` 是独立的项目页，原 URL 的大写 `L` 要保留。两者使用各自的仓库和部署配置。这里不配置 `/Lily/` 前缀，不创建同名目录，不启用全站重定向，不修改 Lily。若未来要绑定自定义域名，先单独评估它对项目页地址的影响。

<a id="recovery"></a>
## 6. 排错与回退

| 症状 | 先查什么 |
| --- | --- |
| 安装或构建失败 | `node -v` 是否为 24；在仓库根目录用 `npm ci` 重新安装。查看日志第一条错误，不要删除锁文件绕过问题。 |
| 新文章没有出现 | 检查 `.md` 目录层级、`layout` 相对路径、日期和扩展名。检查是否只在普通分支上，或预览的是旧 `dist/`。 |
| 本地正常、线上 404 | 仓库名应为 `saito-karuha.github.io`，Settings → Pages → Source 应为 GitHub Actions，检查大小写和结尾 `/`。不要去改 Lily。 |
| 合并后仍是旧内容 | 在 Actions 核对 SHA、两阶段状态和 Pages 环境审批。刷新缓存或使用无痕窗口。只需重新发布时，在 Actions 的 GitHub Pages 工作流上选 `Run workflow`，选择 `main`。 |
| 工作流文件无法推送 | 检查当前账号的仓库写权限及 CLI 的 workflow 授权。不要把令牌发给 Agent。 |

**撤回一次普通内容提交**：从最新 `main` 开新分支，查看目标提交，执行 `git revert <提交哈希>`，重新构建，走同样的 PR 流程。对合并提交先确认父提交，不要盲目套用命令。不要 `push --force`，不要直接改 `dist/`。如果误公开了私人资料，普通回退不会清除 Git 历史和缓存，应先停止传播并通知站点主人，另行处理历史与缓存。

## 7. 交接给下一位 Agent

可直接交代：“先读 `AGENTS.md` 和 `docs/maintenance.md`，再检查当前分支与未提交改动。只修改我指定的内容，不上传 CV，不动 Lily。用 `npm run build` 验证，并说明预览地址、改动文件、哪些内容尚未发布。未经我明确要求，不提交、不推送。”
