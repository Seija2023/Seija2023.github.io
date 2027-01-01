# 博客架构与维护入口

[维护约定](AGENTS.md) · [设计规范](DESIGN.md) · [工作流程](WORKFLOW.md) · [V1.0 实际截图](docs/references/v1.0/README.md)

本文以 [现代日系极简 V1.0 源码](https://github.com/Seija2023/Seija2023.github.io/tree/ee91beae3e0d9f6b1794f62281d4a60ed79feff0) 为视觉基准。以下已按 V1.1 更新，保留已发布文章、原网址和评论关联。

## 网站如何生成

[博客](https://seija2023.github.io/) 由 Astro 5 静态构建。文章和媒体保存在 Git，Pages CMS 直接提交文件。GitHub Actions 构建并发布到 GitHub Pages。读者打开页面后，浏览器按需加载搜索索引和外部评论。

- [astro.config.mjs](astro.config.mjs) 设置站点地址、站点地图和内容处理插件。[src/config.ts](src/config.ts) 保存站点信息、菜单和评论等配置，组件通过 [src/utils/config.ts](src/utils/config.ts) 读取。
- 页面入口在 [src/pages/](src/pages/)。构建后首页为 `dist/index.html`，例如 `/blog/life-notes/` 对应 `dist/blog/life-notes/index.html`。只改源码，勿手改或提交 `dist/`。
- [public/](public/) 内文件按原路径复制到站点根目录。组件导入的 [src/assets/](src/assets/) 图片可由 Astro 处理并生成到 `dist/_astro/`。根目录维护文档及 `docs/` 下的截图不进入网站页面或静态资源目录。

## 按网址找入口

下表中的入口均相对于 `src/pages/`。花括号表示实际 ID、分类名或标签名。

| 公开路径 | 入口文件 | V1.1 行为 |
| --- | --- | --- |
| `/`、`/2/` 等 | `[...page].astro` | 普通文章按发布日期倒序，每页 10 篇。页数足够时才生成后续分页 |
| `/archives/` | `archives/[...page].astro` | 普通文章每页 10 篇，站点记录单列 |
| `/tech/`、`/life/` | `tech.astro`、`life.astro` | 分别精确匹配分类「技术分享」「生活记录」，不分页 |
| `/categories/{分类}/`、`/tags/{标签}/` | `categories/[category]/[...page].astro`、`tags/[tag]/[...page].astro` | 仅用公开条目生成路径，含原测试页的历史分类，先按每页 5 篇分页，再由列表组件筛选显示 |
| `/blog/{id}/` | `blog/[...slug].astro` | 仅公开和隐藏生成详情页，只有公开普通文章参与上一篇、下一篇导航 |
| `/projects/`、`/about/` | `projects.astro`、`about.mdx` | 项目展示与关于页各自维护，关于页使用 Markdown 布局并关闭评论 |
| `/guestbook/`、`/404.html` | `guestbook.astro`、`404.astro` | 独立留言板与自定义错误页 |
| `/search.json`、`/rss.xml` | `search.json.ts`、`rss.xml.js` | 构建时生成，均只含公开普通文章及公开站点记录，排除测试页 |

[src/utils/posts.ts](src/utils/posts.ts) 按 ID 区分内容。基准有 6 篇详情页，其中 2 篇普通文章、3 篇站点记录（`welcome`、`technology-notes`、`life-notes`）和 1 篇「测试页面」。例如 `/blog/life-notes/` 是栏目说明，生活文章列表在 `/life/`。隐藏列表项仍可通过原网址访问，不能用来存放私密草稿。

## V1.1 的文章状态如何生效

1. [.pages.yml](.pages.yml) 提供必选的 `status` 下拉框和列表列，新建默认 `draft`。原有六篇仅在 YAML 头增加 `status: public`，避免下次用 CMS 保存时误套用草稿默认值。旧版原始哈希只适用于 V1.0。[内容定义](src/content.config.ts)兼容未写字段的旧文，默认 `public`，非法值会导致构建失败。
2. [文章筛选](src/utils/posts.ts)集中定义公开、可生成详情、普通文章、站点记录与搜索/RSS 收录条件。先过滤再分页、汇总分类和标签或计算上一篇、下一篇。不要把非普通文章反推为站点记录。新增插件或复用旧主题小部件时，禁止直接向读者展示未过滤的集合。
3. `hidden` 保留原详情、正文和 Waline，去除可能指向不存在页面的分类及标签链接。[MarkdownLayout](src/layouts/MarkdownLayout.astro) 经 BaseLayout 向 CommonMeta 传入 `noIndex`。[站点地图](astro.config.mjs)在生成静态页后检查各文章 HTML 的 robots 标记，过滤隐藏路径。修改输出格式或页面元数据时应一起测试。
4. `draft` 不进入详情路由，也不生成只有草稿或隐藏文章才用到的分类及标签页。所有普通文章撤下后，首页、归档及栏目仍保留。切换状态不改文章 ID 和评论路径。文章外部手填链接、公开图片和 Git 历史不受此项开关控制。

## 常见改动该看哪里

### 内容、分类与图片

- [Pages CMS 操作指南](docs/CONTENT_EDITOR.md) 对应 [.pages.yml](.pages.yml)。在 `main` 保存会提交到 [src/content/blog/](src/content/blog/)。新建时文件名模板为 `{year}-{month}-{day}-{primary}.md`。编辑旧文时保留原文件名和目录，标题可独立修改。移动或改名可能改变 Astro 的 `post.id`、网址和评论归属。
- [src/content.config.ts](src/content.config.ts) 读取文件名不以 `_` 开头的 Markdown、MDX。必填元数据为 `title`、`description`、`pubDate`。分类和标签用数组。CMS 开启字段合并，编辑复杂文章仍需核对差异，尤其是公式、代码、Mermaid 和表单未列出的字段。
- 首页显示首个分类、`excerpt` 或回退到 `description`。普通封面直接引用图片，缺图时使用纯文字布局。CMS 上传文件在 `public/images/posts/`，文章引用 `/images/posts/…`。
- **两张首页照片有专门映射。** 首页的 `homePhotos` 将 `/images/posts/acgn-meme-localization/cover.svg` 与 `/images/posts/music-listening-top100/cover.svg` 两个原封面路径分别映射到 `src/assets/journal/` 下的 `coast.webp` 与 `vinyl.webp`。仅替换原 SVG 的内容不会改变首页照片。详情页仍使用文章封面，正文已引用同一路径时避免重复显示。

### 项目页的内容与封面

在 [projects.astro](src/pages/projects.astro) 的 `projects` 数组维护展示顺序、标题、可选副标题、简介、按钮文字、网站与源码地址。序号按顺序生成。简介的字符串按阅读停顿分组，组合后应是完整句子。每项的 `preview` 同时用于标题锚点和选择配图，新增项目时使用唯一值，并在模板里提供对应配图。项目不从 Pages CMS 的文章列表读取。

| 项目 | 访问入口 | 源码 | 配图 |
| --- | --- | --- | --- |
| iM@S Atlas | [图鉴首页](https://imas-atlas.github.io/) | [imas-atlas/imas-atlas.github.io](https://github.com/imas-atlas/imas-atlas.github.io) | `atlas` · [站内截图](src/assets/projects/imas-atlas.jpg) |
| 五子棋网页游戏 | [在线体验](https://seija2023.github.io/gomoku-web/) | [Seija2023/gomoku-web](https://github.com/Seija2023/gomoku-web) | `gomoku` · 本页 SVG 和 `stones` 棋子坐标 |

图鉴和五子棋独立发布。图鉴升级后，博客截图不会自动变化。需要更新时，在无个人浏览记录的窗口截取公开首页，核对画面没有个人信息，按 [A 方案](DESIGN.md) 的尺寸替换原图。Astro 在构建时输出 512、768、1184px 三档 WebP，博客无需在访问时加载图鉴站点。检查新截图、替代文字、四个外链及双端布局后再发布博客。

### Journal SC 字体与构建检查

[全局样式](src/styles/global.css)声明 Journal SC，[BaseLayout](src/layouts/BaseLayout.astro) 预加载同一文件。[Astro 配置](astro.config.mjs)注册[字体插件](src/plugins/journalFonts.mjs)，在 `astro:build:done` 运行。PR、Pages 部署和本地生产构建使用同一路径。

1. 读取每页 HTML、内联样式和 `/_astro/` 样式表，查找 `font` 或 `font-family` 中直接使用 `var(--serif)` 的选择器，收集相关汉字、假名、东亚标点与全角字符。另计入[搜索组件](src/components/Search.astro)提示、公开搜索索引标题和 Waline 的中文计数与排序标签。访客输入、评论正文、图片内文字及代码和公式不在检查范围。新增运行时文字、伪元素文字或间接字体变量时需同步检查收集逻辑。
2. 核对基础字体与预加载地址，读取实际 WOFF2 字形映射。缺字时从锁定的 `@office-rs/fonts-notoserifcjksc` 本地分片提取同版字形，通过 `subset-font` 在 `dist/fonts/` 生成带内容哈希的补充文件。页面用 `unicode-range` 精确引用所需字符。构建依赖不下发给浏览器，读者无需访问外部字体服务。
3. 重新读取补字后的页面和字体。未覆盖时输出页面路径与 Unicode 编码并终止构建。隐藏文章只向自己的详情页补充特有字形，草稿没有输出页。公开搜索标题可在全站弹窗显示。不要把原始文章或非公开标题写入共享样式和调试日志。

日常发文不必重做基础字体。确需重制时，用同版 Noto Serif CJK SC Regular 的完整 OTF，保留原字库字符，并入所需公共字符。沿用 WOFF2、`noHinting: true`、`keepFeatures: ["locl"]` 和 `preserveNameIds: [13, 14]`。核对原字形轮廓、字宽和行高指标，保留 [OFL](public/fonts/OFL.txt)，将文件 SHA-256 前 10 位同步写到全局样式和预加载地址的 `?v=` 参数。

### 布局与交互

| 需求 | 维护入口与检查点 |
| --- | --- |
| 改全站样式或单页留白 | [BaseLayout.astro](src/layouts/BaseLayout.astro) 引入 [global.css](src/styles/global.css)。局部布局先查页面或组件自己的 `<style>`，正文另有 [markdown.stylus](src/styles/markdown.stylus) |
| 改导航或增加栏目 | `src/config.ts` 的 `menu` 控制顶栏，[Header.astro](src/components/Header.astro) 处理高亮和移动端。[SectionIndex.astro](src/components/SectionIndex.astro) 单独定义栏目切换及站点记录，[ArchiveList.astro](src/components/ArchiveList.astro) 按年列文章。新增分类不会自动添加顶栏或独立栏目 |
| 改页脚或返回顶部 | [Footer.astro](src/components/Footer.astro) 显示构建时年份、GitHub 和 RSS 链接，并绑定返回顶部按钮 |
| 改文章详情 | [BlogLayout.astro](src/layouts/BlogLayout.astro) 包装 [MarkdownLayout.astro](src/layouts/MarkdownLayout.astro)，后者复用全站布局并处理分类链接、封面、目录和评论。文章默认开目录，有至少两个标题时才渲染 `TocSidebar` |
| 改搜索或 SEO | [Search.astro](src/components/Search.astro) 首次打开时读取索引，Fuse 匹配标题、简介、关键词、标签和分类，正文及 `excerpt` 不参与。[CommonMeta.astro](src/components/partial/CommonMeta.astro) 负责规范网址和分享元数据，站内链接复用 [urlFor.ts](src/utils/urlFor.ts) |
| 修复切页后按钮失效 | 全站启用 `ClientRouter`。检查 `astro:page-load` 绑定及 [ThemeScript.astro](src/components/partial/ThemeScript.astro) 的主题恢复，分别测试直接打开和站内跳转，确认没有重复触发 |

**识别旧主题文件。** V1.0 的导航、搜索、主题切换不经 `MobileNav.astro`、`partial/SearchBox.tsx` 或 `partial/ThemeBtn.tsx`。全站样式入口是 `global.css`。`Sidebar.astro` 未挂载，但文章目录仍用 `sidebar/TocSidebar.astro`，关于页仍读 `SIDEBAR.avatar`。改动前从页面追踪实际导入关系，避免批量清理同名文件或配置。

## 评论与数据边界

[文章评论入口](src/components/post/Comment.astro) 受文章 `comment`（默认开启）、`WALINE.enable` 和 `serverURL` 控制。[留言板](src/pages/guestbook.astro) 独立检查后两项，直接加载同一 [Waline 客户端](src/components/post/comment/WalineComment.astro)。当前允许免登录、必填昵称，未显式传入 `path`。保留既有页面路径、末尾斜杠及 `#comments` 锚点。

[Waline 服务](https://seija-waline.vercel.app/) 独立部署在 Vercel，代码在 [seija-waline](https://github.com/Seija2023/seija-waline)，评论保存在 Neon PostgreSQL。回退博客提交只能恢复网页文件。评论备份、审核、反垃圾和账号管理属于服务端操作。[Waline 配置说明](docs/WALINE_SETUP.md) 含初装示例，日常维护无需重新注册。前端仅按需读取公开的 `PUBLIC_TURNSTILE_SITE_KEY`。公开仓库和截图不得包含令牌、数据库连接串或服务端密钥。

## 发布与排障

[PR 检查](.github/workflows/build.yml) 对目标为 `main` 的拉取请求执行构建验证。[部署工作流](.github/workflows/deploy.yml) 在推送至 `main` 或手动触发时构建并发布，未按文件路径过滤，纯文档提交通常也会触发。两者使用 Node.js 24 和 pnpm 9.6.0。复现构建时依次执行 `pnpm install --frozen-lockfile`、`pnpm run build`。发布权限和验证步骤见 [工作流程](WORKFLOW.md)。

1. **保存后线上没变**。核对 CMS 选中的仓库和分支、实际提交 SHA，再看对应 Actions 的构建和部署是否都成功。先查文章状态与原网址，再查分类、筛选和分页，最后排除缓存。
2. **旧文可读但搜不到**。直接检查 `/search.json` 是否含该 ID。缺失时查构建和过滤条件，存在时用标题或简介检索，另查 `/rss.xml` 中的链接。
3. **评论区空白**。先区分组件未渲染、客户端加载失败、服务请求报错和返回空列表。只读检查 `#comments`、网络请求中的路径和服务地址，并与原网址对比。不要发测试留言、清库或重建服务来验证样式。
