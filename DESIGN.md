# Seija's Blog 设计基准 · V1.0

现代日系极简版，取自 [ee91bea](https://github.com/Seija2023/Seija2023.github.io/tree/ee91beae3e0d9f6b1794f62281d4a60ed79feff0)。先看[电脑端与手机端实景](docs/references/v1.0/README.md)，再按下面的参数定位差异。照片、日期、文章数量会随发布变化，重点比对层级、留白、裁切和阅读宽度。

## V1.0 的视觉语言

暖白纸面、深色文字、低饱和橄榄绿。首页由两幅并排的横向照片建立节奏，文章页把空间留给正文。手写签名、标题旁的小枝叶、细线箭头是主要装饰。列表以间距和细线分组，正文保持单栏。

### 配色与字体

[全局样式](src/styles/global.css)以 `:root` 定义浅色，`[data-theme="dark"]:root` 覆盖深色。[主题脚本](src/components/partial/ThemeScript.astro)优先读取用户选择，自动模式按系统偏好初始化。

| CSS 变量 | 浅色 | 深色 | 用途 |
| --- | --- | --- | --- |
| `--color-background` | `#fdfdfb` | `#20211f` | 页面底色 |
| `--ink` | `#302e29` | `#eeede5` | 标题和正文 |
| `--muted` | `#605e55` | `#bebfb3` | 日期、分类、摘要 |
| `--line` | `#d9d8cf` | `#454640` | 分隔线和边界 |
| `--color-link` | `#666837` | `#c6cb96` | 链接、箭头和当前导航 |
| `--sprig` | `#82834e` | `#c3c892` | 枝叶 |
| `--color-code-background` | `#f3f3ee` | `#2e2f2b` | 代码背景 |

`--red-*` 沿用旧名称，实际是橄榄色和纸色的不同明度。改动会波及引用、表格、封面底色及评论区。

- `--serif` 用于首页条目、导航和标题，依次为 Georgia、Times New Roman、Journal SC、Songti SC、Noto Serif CJK SC、Source Han Serif SC、STSong、SimSun、serif。
- `--sans` 用于日常阅读，依次为 -apple-system、BlinkMacSystemFont、Segoe UI、PingFang SC、Microsoft YaHei、Noto Sans CJK SC、sans-serif。全站默认 `400 1rem/1.75`。
- [本地 Journal SC](public/fonts/journal-sc.woff2) 来自 Noto Serif CJK SC Regular 2.003，由 [BaseLayout](src/layouts/BaseLayout.astro) 预加载，字重 400–500，`font-display: swap`。[字体许可](public/fonts/OFL.txt)随字体保留。
- 项目名下的中文副标题、介绍和链接沿用 `--serif`，与站内其他衬线文字统一。新字由[构建插件](src/plugins/journalFonts.mjs)按页补齐。不要为个别汉字另设字体、字重或字间距。拉丁文字仍优先用原西文字体，正文、代码、公式和评论内容保留原样。
- 验收时观察“偶像大师入坑指南与全企划图鉴”“多语言检索”和“没有找到相关文章，试试其他关键词。”的笔画和粗细。对照同一设备的换行、段高、图片位置和链接对齐情况。系统字体、渲染方式和缩放比例仍可能因设备而异。

### 页面框架

[页头](src/components/Header.astro)、首页与[页脚](src/components/Footer.astro)居中，宽度 `min(93.5%, 1440px)`。普通内页为 `min(88%, 900px)`，阅读栏上限 760px。

- 页头单行最小高度 `clamp(84px, 6.8vw, 104px)`。左侧是可回首页的手写 Seija 内联 SVG（`3.6em × 1.8em`）和英文后缀，中间为「文章、项目、留言、关于」，右侧为搜索和主题按钮。当前导航项用细下划线标示。
- 栏目标题 `.page-title` 使用衬线体，`400 clamp(1.55rem, 2.3vw, 2.2rem)/1.5`，字距 `.085em`。右侧留 `.64em` 后用[枝叶 SVG](public/images/sprig.svg)作蒙版，尺寸 `1.75em × 1.22em`。宽度 ≥1024px 且宽高比 ≥5∶3 时，标题上下内边距收至 `2vw 1.8vw`。
- 宽度 ≤700px 时，左右各留 20px，签名和工具同排，导航另起一行。栏目标题缩至 `1.42rem`，上下内边距 `1.6rem 1.4rem`。≤360px 时左右各留 16px。页脚保留版权、GitHub 和 RSS。向下滚动 550px 后显示回到顶部按钮。

[站点图标](public/images/favicon.svg)和[默认分享图](public/images/hero.svg)由 [CommonMeta](src/components/partial/CommonMeta.astro) 引用。首页主体从「最新文章」开始。

### 首页与封面

`src/pages/[...page].astro` 按新到旧列出常规文章，每页 10 篇。两列等宽，行距 `clamp(2.5rem, 5vw, 5rem)`，列距 `clamp(1.75rem, 3.15vw, 3rem)`。≤740px 改为单列，间距 `2.6rem`。**701–740px 时首页已经是单列，页头仍为一行。**

1. 封面固定 3∶2，`object-fit: cover` 居中裁切，深色模式亮度为 84%。前两项图片立即加载，后续延迟加载。没有 `cover` 的文章以细线分隔、独占一行。
2. 日期按年月日用点分隔，只显示首个分类。标题字重 500，字号 `clamp(1.19rem, 1.865vw, 1.8rem)`，行高 1.46。≥1024px 时，符合 `titleParts` 条件的长标题按破折号或全角冒号分行。单列时字号 `clamp(1.2rem, 4.95vw, 1.45rem)`，行高 1.55。
3. 摘要优先取 `excerpt`，为空时取 `description`，右侧保留细箭头。单列时日期与分类为 `.88rem`，摘要为 `.96rem`，摘要行高始终为 1.85。

**为什么首页照片和文章插图不同？** 首页的 `homePhotos` 按完整封面路径匹配两张摄影图，与文章排序无关。

- `/images/posts/acgn-meme-localization/cover.svg` 对应 [coast.webp](src/assets/journal/coast.webp)。
- `/images/posts/music-listening-top100/cover.svg` 对应 [vinyl.webp](src/assets/journal/vinyl.webp)。

这两张图由 Astro 输出 480、768、1080、1440px 四档宽度，质量参数为 84。其他路径直接使用文章封面。[Pages CMS](.pages.yml) 将图片写到 `public/images/posts`。要让上述两篇的首页也显示新图，请上传到**新路径**，在封面字段选择新文件。覆盖原路径会继续命中摄影图映射。

[文章布局](src/layouts/BlogLayout.astro)检查正文是否已包含 `cover` 路径字符串。包含时跳过自动封面，否则在正文右侧显示宽 42% 的封面，≤620px 改为通栏。换图后同时查看首页与正文，保留原有正文插图和链接。

### 内页与交互

- [归档与栏目](src/components/SectionIndex.astro)从「全部、技术分享、生活记录」切换。[列表](src/components/ArchiveList.astro)按年份组织，行内显示月日、标题和箭头。≤700px 时年份移到上方并隐藏箭头。站点记录按需折叠。
- [文章与关于](src/layouts/MarkdownLayout.astro)共用阅读栏。文章先列日期和分类，再排标题，标题为 `500 clamp(1.4rem, 3.6vw, 2rem)/1.5`。[正文](src/styles/markdown.stylus)为 `1.0625rem/1.95`，≤640px 缩到 `1rem`。宽表格、代码、公式在自身区域横向滚动。关于页以 58px [头像](public/images/avatar.svg)、标题和作者开头。
- [目录](src/components/sidebar/TocSidebar.astro)在启用且文章有至少两个章节标题时显示，吸顶并默认收起。展开列表最高 `62dvh`。选中链接后收起，Esc 收起并将焦点还给目录按钮。
- [项目](src/pages/projects.astro)沿用内页框架，当前图文规则见下方的 A 方案。V1.0 原版图片上限为桌面 288px、手机 230px，仅供历史对照。
- [留言页](src/pages/guestbook.astro)与文章评论共用 Waline，`main #comments.waline-comment` 用站点变量统一色彩，顶部以 1px 细线分隔。[404](src/pages/404.astro)提供回首页和归档的入口。
- [搜索](src/components/Search.astro)弹窗最大宽度 640px、高度上限 `76dvh`，打开后聚焦输入框，Esc 关闭。保留跳至正文入口、页头至少 44px 的操作高度，以及键盘焦点提示。全局焦点轮廓为 2px，向外偏移 3px。搜索框聚焦时用下划线提示。
- 首页悬停或键盘聚焦时标题变为链接色，箭头右移 `.22em`。仅支持悬停的设备在悬停时将封面放大到 1.025 倍，历时 0.7 秒。系统要求减少动态效果时，全局过渡和动画时长降至 `.01ms`，滚动改为自动。

### 项目页 A 方案 · 2027-01-01

[电脑端和手机端正式站实景](docs/references/v1.1/projects/README.md) · [维护入口](ARCHITECTURE.md)

[项目作品](https://seija2023.github.io/projects/)保留全站签名、枝叶、标题和页脚。第一项用 iM@S Atlas 的[真实首页截图](src/assets/projects/imas-atlas.jpg)，第二项沿用五子棋的矢量棋盘。图鉴人物只出现在截图内。序号、短线和外链使用站点橄榄色，两项间用细线分隔。

- 桌面在 900px 栏内左图右文，图宽约 37.33%（最大 336px），图文间距 24–44px。两图比例均为 1184∶770，保留截图的搜索栏及六大企划，棋子保持正圆。
- ≤600px 改为上图下文，图片占满正文栏。标题前保留两位序号，副标题可选，简介按短语换行。网站和源码链接最小高度为 44px，窄屏可换行。
- 换图后对照 390px 和 1440px 全页，在 600/601px 两侧检查列数。深色模式下截图亮度为 84%，棋盘为 78%。同时确认键盘焦点可见、两项的源码链接各自指向正确仓库。

## 后续维护建议

- 先明确本次要改的页面、组件、状态和视口。调整一个标题时优先改它所在组件。只有全站都需要相同变化时才改全局变量，并检查浅色和深色。
- 新封面优先选自然光、低饱和、有留白的横图。把主体留在 3∶2 裁切安全区域。界面延续签名与枝叶，不加入东方 Project 元素、角色立绘、自动播放背景或成组的装饰卡片。原有文章题材和插图保持原样。
- 按[实景参考](docs/references/v1.0/README.md)同尺寸复查改动前后。涉及布局时加测对应断点两侧，尤其是 740/741px 和 700/701px。检查长标题、无封面、字体回退和键盘操作，确认页面整体无横向溢出。
- 按[维护流程](WORKFLOW.md)记录差异。日常发文或局部修正保留 V1.0 原图。经确认的新版设计另存一组截图，注明提交、视口和有意改变的细节。
