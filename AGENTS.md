# 狩ルハ：接手约定

先读 [README.md](README.md) 和 [维护手册](docs/maintenance.md)。本文件适用于整个仓库；优先遵循站点主人当前明确的指示。

- 先看 `git status --short --branch`，不要覆盖别人的未提交修改。只更改任务相关文件；未经要求不要提交、推送或修改 Pages 设置。`main` 的推送会公开发布。
- 站名「狩ルハ」，昵称 `karuha`，论文署名 `Tingyu Li`。个人空间优先。Home/Research 英文简练，兴趣只写一行。轻松感来自秋日站台、手绘明信片和 Garden。不要把站点改成卡片仪表盘，不给 Garden 三入口补中文副标题。不要固定页面高度；保留移动端布局和减少动效偏好。
- 首页简介在 `src/pages/index.astro`，学术简介在 `src/pages/research.astro`。研究方向、实习起止时间与导师只用主人确认的信息；两段 `Present` 可以并行。不要从旧简历推断截止时间或投稿状态。不要编造文章、论文、录用或链接。
- 论文和实习编辑 `src/data/research.ts`，数组手动倒序。实习为“机构 | 实验室”，下一行是方向和带链接的导师。写 Blog/Garden 用 Markdown，注意两种 `layout` 相对路径不同。不要把草稿写进 `src/pages/`，这里没有自动隐藏草稿或定时发布。
- 不上传或链接 CV。不把源图、个人配置、凭据、草稿或设计稿放进公开仓库、构建产物或历史。不要改 `Lily` 仓库、设置 `base: '/Lily/'` 或添加根域名重定向。只发布 `dist/`。
- Node 24，使用 `npm ci` 和 `npm run build`。有页面变更时预览宽屏及手机，试点对应链接并滚动到底部。先用 `git diff --check` 和 `git diff --cached --stat` 确认范围。汇报改动、测试、是否已推送及是否线上核实。不要依赖上一个 Agent 的本地聊天记录。
