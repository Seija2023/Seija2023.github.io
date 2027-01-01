# Seija's Blog

个人博客：技术分享、生活记录与项目作品。

**网站**：https://seija2023.github.io/  
**项目**：https://github.com/Seija2023/Seija2023.github.io

## 发布与管理文章

本站已经配置 [Pages CMS](https://app.pagescms.org/) 可视化文章管理。首次使用请用 GitHub 登录并授权访问此仓库；详细说明见 [Pages CMS 使用指南](docs/CONTENT_EDITOR.md)。

文章继续存储在 `src/content/blog/` 中。你可以在 Pages CMS 直接创建、编辑、上传图片、设置分类及标签；保存后提交到 `main`，GitHub Actions 自动更新博客。高级 Markdown / LaTeX / Mermaid 内容建议使用源码模式。

也可以直接在 GitHub 编辑 Markdown 文件，不必使用 CMS。

**V1.1 文章状态**　在“博客文章”中打开文章，在标题下方选择状态并保存。新建默认为**草稿**，不会生成前台页面。**隐藏**可凭原网址访问，**公开**按原栏目规则展示。切换状态无需改文件名。公开仓库仍能看到源文件。详见[操作指南](docs/CONTENT_EDITOR.md)。

## 栏目

- 点击站名返回首页。顶部导航提供文章、项目、留言和关于四个入口。
- 在[文章归档](https://seija2023.github.io/archives/)中按技术分享或生活记录查看文章。归档底部的“站点记录”收录欢迎文和栏目说明。
- 公开文章照常用 `categories` 分类，首页按发布日期倒序展示。
- 首页在电脑上双栏展示，在手机上单栏展示。新文章使用 Pages CMS 中的封面图片，建议使用横向 3:2 的照片。无封面时显示纯文字。
- 首页的海边铁路和黑胶唱机是为两篇现有文章生成的独立配图，文章内的原图不变。通过 Pages CMS 换用新的封面文件后，首页也会使用新封面。
- 所有文章和页面都使用 Astro 构建，通过 GitHub Actions 发布到 GitHub Pages。

## 匿名评论

本站的 [留言板](https://seija2023.github.io/guestbook/) 和文章底部使用 Waline，访客无需注册即可留言，正常评论提交后直接公开（垃圾评论仍可能被系统拦截）。服务端部署于 Vercel，评论数据保存在 Neon PostgreSQL。详细配置参见 [Waline 配置文档](docs/WALINE_SETUP.md)。

## 长期维护

日常发文沿用上方的 Pages CMS 流程。修改网站时先读[维护总则](AGENTS.md)，新开会话可直接复制[完整提示词](docs/SESSION_PROMPT.md)。

- [V1.0 电脑与手机实景、原始设计稿](docs/references/v1.0/README.md) · [原网址和文章校验表](docs/references/v1.0/routes.md)
- [设计规范](DESIGN.md) · [架构与文件位置](ARCHITECTURE.md) · [验收、发布与回退](WORKFLOW.md)
- [版本记录](CHANGELOG.md) · [后续计划](ROADMAP.md)

## 版权
文章、图片等站点内容请使用自己拥有版权或已获得许可的素材。软件许可详见 `LICENSE`。

标题和导航使用本地 Noto Serif CJK SC 字体子集，许可见 [SIL OFL 1.1](public/fonts/OFL.txt)。其余字符由系统字体补齐。

本站项目模板来源于 [D-Sketon / Astro Theme Reimu](https://github.com/D-Sketon/astro-theme-reimu)。
