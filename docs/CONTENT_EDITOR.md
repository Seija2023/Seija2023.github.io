# Pages CMS：博客文章管理指南

本博客采用 Astro + GitHub Pages。文章以 Markdown 文件形式保存在 `src/content/blog/`，通过 GitHub Actions 自动部署。Pages CMS 是 GitHub 仓库的可视化内容编辑器，**不需要再配置数据库、Vercel 或服务器**。

**标题出现新字时**　正常保存即可。发布时网站会自动给标题等衬线文字补字，不需要上传字体。若 GitHub Actions 提示 `Journal SC missing glyphs`，本次更新未发布，线上保留上次成功的版本。保留原文，把报错的页面路径和字符编码交给维护者按[字体检查流程](../WORKFLOW.md)处理。

## 初次开启后台（只需一次 GitHub 账号授权）

1. 打开 **https://app.pagescms.org/**，选择 **Sign in with GitHub**。
2. 根据 Pages CMS 页面提示，安装/授权其 **GitHub App**。可以选择 **Only select repositories**，仅授予 `Seija2023/Seija2023.github.io` 仓库访问权限，不必授权 `seija-waline` 或其他项目。
3. 打开仓库 `Seija2023/Seija2023.github.io`，选择 `main` 分支。
4. 根目录已有 `.pages.yml`，应显示 **博客文章** 集合，以及已有的 Markdown 文章。**不需要重新创建 .pages.yml。**

授权须在你的 GitHub 账户里由你本人完成。不要把密码、GitHub Token 发给任何人。

## V1.1 · 选择文章状态

打开 [Pages CMS](https://app.pagescms.org/) 中的博客仓库，选 `main` → **博客文章** → 选择文章。在标题下方找到 **文章状态**，选好后点击保存。等待[部署](https://github.com/Seija2023/Seija2023.github.io/actions/workflows/deploy.yml)完成再检查前台。

| 状态 | 普通文章在首页、归档、栏目、分类、标签、相邻文章、搜索、RSS 和站点地图中 | 持有原链接的人 |
| --- | --- | --- |
| 公开 · `public` | 按现有规则展示 | 可以阅读 |
| 隐藏 · `hidden` | 不展示 | 可以阅读，保留原评论区，页面带 `noindex` |
| 草稿 · `draft` | 不展示 | 不生成文章页，旧网址部署后返回 404 |

- **继续写作或临时撤下**。新建文章默认选中草稿。填写必填项后点击创建或保存，才能将草稿写入仓库、换设备继续编辑。编辑器界面里的本地 Draft 提示仅代表尚未提交的编辑。复制已有文章时先检查复制过来的状态。
- **发给有链接的朋友**。选隐藏，保存后分享原链接。知道链接的人都能打开，外部已有链接仍然可用。搜索引擎需要重新抓取才能更新结果，以前发出的 RSS 内容无法撤回。
- **恢复公开**。同一篇文章改回公开，保持文件名不变。状态切换不会删除评论，原网址可重新关联到原讨论。文章自身的“允许评论”选项仍然生效。
- **隐私边界**。仓库、提交历史、公开图片及既有快照可被访问。不要存放秘密信息。手工写在其他页面正文里的链接不会被自动改写。
- **直接写 Markdown**。在文件顶部的 YAML 区写 `status: draft`、`status: hidden` 或 `status: public`。兼容旧文件，省略字段按公开处理。不要通过修改文件名切换状态。

## 日常新建与编辑文章

1. 进入 **博客文章**，点击新建文章或打开现有文章。
2. 填写标题、文章状态、简介、发布日期、分类、标签、摘要（可选）、封面（可选）及正文。
3. **新建文件名建议使用英文或拼音**，如 `power-electronics-notes.md`。文件名决定网址。发布后请勿随意改名，以免旧链接及 Waline 评论关联失效。
4. 选择 **保存/提交**，Pages CMS 会将 Markdown 修改提交到 GitHub `main` 分支，现有 GitHub Actions 会自动重新构建博客。每种状态都会触发构建，只有公开或隐藏会生成文章页。
5. 打开 https://seija2023.github.io/ 检查最终页面和排版。

**分类名称非常重要：** 博客的 `/tech` 只聚合 `技术分享` 分类，`/life` 只聚合 `生活记录` 分类。新分类与标签可在 CMS 中输入，但**新增顶部独立导航栏目**需要另行修改 `src/config.ts` 和 Astro 页面，单独添加分类不会自动增加顶栏按钮。

### 文章显示在哪里

- 普通文章选择公开后会进入首页和“文章”归档。首页优先显示“摘要”，没有摘要时显示“文章简介”。填好封面后，首页自动生成缩略图。
- 点击“文章”后可切换“全部”“技术分享”和“生活记录”。原有的 `/tech/` 和 `/life/` 继续使用。
- 欢迎文和两篇栏目说明收在归档底部的“站点记录”中。原测试页保留原网址，列表、搜索和 RSS 不再展示。隐藏列表项不等于设为私密。
- 这些特殊文章标为公开时沿用原展示规则。若改为隐藏或草稿，也会从站点记录、栏目说明链接、分类、标签与各项索引中移除。

## 图片和技术内容

- CMS 上传的文章图片存放到仓库 `public/images/posts/`，公开引用路径是 `/images/posts/文件名`。
- 一般生活随笔可以在 **Editor（可视化）** 模式编辑，插入图片或普通 Markdown。
- 数学公式（LaTeX）、Mermaid 流程图、代码块及复杂语法，建议在 **Source（源码）** 模式下编写和检查。富文本编辑器可能改变特殊语法；编辑复杂技术文章前可以利用 GitHub 历史记录查看差异。
- `.pages.yml` 配置了 `settings.content.merge: true`，以尽量保留编辑器之外的既有 frontmatter 字段（例如 `updatedDate`）。对复杂 MDX 页面和主题代码不建议直接使用这套文章表单。

## 修改哪些内容需要代码？

| 修改需求 | 操作方式 |
| --- | --- |
| 新增、编辑、切换文章状态、删除文章 | Pages CMS |
| 标题、分类、标签、封面、正文 | Pages CMS |
| 技术分享、生活记录分类归档 | 在文章中填写对应 `categories` 值 |
| 新的顶部菜单、独立栏目、项目展示页面 | 修改 Astro 页面与 `src/config.ts` |
| 网站主题、功能、评论系统 | 修改代码，Waline 在独立服务端仓库中管理 |

### 相关链接

- [Pages CMS 管理后台](https://app.pagescms.org/)
- [Pages CMS 官方配置文档](https://pagescms.org/docs/configuration/)
- [博客仓库](https://github.com/Seija2023/Seija2023.github.io)
- [本站博客](https://seija2023.github.io/)
