# 博客变更记录

[维护总则](AGENTS.md) · [后续计划](ROADMAP.md) · [提交历史](https://github.com/Seija2023/Seija2023.github.io/commits/main/)

这里记录用户能感知的变化、维护决策和可追溯的基准。日期使用北京时间。站点设计版本独立于 [package.json](package.json) 的软件版本。V1.0 对应的包版本为 `0.4.2`。仅建立文档基准，不创建同名 Git 标签，也不改包版本。

## 2027-01-01 · V1.1.1 全站衬线字体补字 · L4

- 修复[项目页](https://seija2023.github.io/projects/) iM@S Atlas 中文介绍、搜索提示及评论区固定标签缺字。Journal SC 从 510 个字符增至 540 个，增加 10,256 字节。原有字形轮廓与字宽不变，保留 V1.0 的字体搭配、字号、行高及 V1.1 项目页布局。
- [构建检查](src/plugins/journalFonts.mjs)随 Astro 生产构建执行，按页生成本地补充字库，仍缺字时阻止部署。当前 24 个页面共检查 498 个不同的东亚字符，基础字库已全部覆盖。本次无需额外字体请求。[维护流程](WORKFLOW.md)和[编辑指南](docs/CONTENT_EDITOR.md)已更新。
- 以 [b8ea9bd](https://github.com/Seija2023/Seija2023.github.io/commit/b8ea9bd40663fa412f63ed3c19ac7976c379fd97) 为对照，核验 443 个链接、93 个标题、7 处评论入口、文章状态、搜索、RSS 与站点地图。字体测试和三状态测试通过。临时样文验证汉字、假名按需加载，另用源字体不支持的字符验证构建失败。
- 发布前在浏览器 390 × 844 和 1440 × 960 两种视口对照所有页面，所查元素的纵向位置、高度与排版属性一致，无页面横向溢出。项目页另测 320–1440px 共 13 种宽度，复查浅深色、搜索和站内切页。手机使用响应式视口。保留原版参考图。
- [8247a99](https://github.com/Seija2023/Seija2023.github.io/commit/8247a997cf8781cc612b8b796a199b9e15cf23db) 已通过 [GitHub Pages 部署](https://github.com/Seija2023/Seija2023.github.io/actions/runs/53086537148)。正式站复查[项目页双端实景](docs/references/v1.1.1/projects/README.md)、新版字体资源、首页往返、留言板表单和评论排序标签。

## 2027-01-01 · V1.1 项目页 A 方案 · L3

- [项目作品](https://seija2023.github.io/projects/)按顺序展示 iM@S Atlas 和五子棋。图鉴采用首页实景，保留原棋盘和五子棋入口。两项均有独立的访问及源码链接。[设计规范](DESIGN.md)记录双端布局，[维护入口](ARCHITECTURE.md)说明换图和增补项目的方法。
- 基于 [bf008af](https://github.com/Seija2023/Seija2023.github.io/commit/bf008af5470899dd8282be9e31dab71cdc279c50) 构建对照。24 个页面中只有项目页变化，另生成三档 WebP。其他页面、RSS、搜索索引和站点地图逐字节一致。保留文章状态、原网址和评论关联。
- 发布前构建和页面 ESLint 检查通过。在浏览器中检查 320–1440px 共 13 种宽度，包括 390 × 844、1440 × 960 和 600/601px。复查浅色、深色、站内往返、键盘焦点，分别打开两个项目及其源码库。手机检查采用响应式视口。
- [46cafde](https://github.com/Seija2023/Seija2023.github.io/commit/46cafde56dcdf80598a27de1295f54a7bae378c0) 已通过 [GitHub Pages 构建和部署](https://github.com/Seija2023/Seija2023.github.io/actions/runs/53084473743)。上线后复核[项目页双端实景](docs/references/v1.1/projects/README.md)、手机首页往返、图片加载及四个外链地址。

## 2027-01-01 · V1.1 文章状态管理 · L4

- [Pages CMS](docs/CONTENT_EDITOR.md) 增加公开、隐藏和草稿三种状态。新建默认草稿。隐藏保留原网址与评论，退出列表、分类、标签、相邻文章、站内搜索、RSS 与站点地图，并添加 `noindex`。草稿不生成详情页。
- 原六篇文章只在 YAML 头部新增 `status: public` 一行。移除这一行后与 [V1.0](docs/references/v1.0/routes.md) 源文件逐字节一致。原有测试页及站点记录保留各自展示规则。同日文章按 ID 排序，稳定归档和索引顺序。
- 新增[独立构建测试](scripts/check-visibility.mjs)。验证混合状态、全部草稿、恢复公开、缺字段旧文及评论挂载。保留 V1.0 视觉基准和 38 个既有页面。
- 发布前在相同环境构建 V1.0 与 V1.1，现有内容的 195 个输出文件完全相同。核对桌面及手机布局时，用正式站对照等价页面，并检查构建产物的响应式规则，未在正式站发布测试文章。实际部署状态见 [Pages 工作流](https://github.com/Seija2023/Seija2023.github.io/actions/workflows/deploy.yml)。

## 2027-01-01 · V1.0 维护资料归档

- 以 2026-12-29 已发布的现代日系极简版为起点，补充[跨会话入口](AGENTS.md)、[设计参数](DESIGN.md)、[代码与数据位置](ARCHITECTURE.md)、[验收及发布流程](WORKFLOW.md)和[新会话提示词](docs/SESSION_PROMPT.md)。
- 存档[第三套设计稿及正式站六张截图](docs/references/v1.0/README.md)，覆盖首页、归档和文章首屏。电脑与手机布局分别采用 1440 × 960、390 × 844 的浏览器视口。
- [网址与文章清单](docs/references/v1.0/routes.md)记录 37 个站点地图页面、独立错误页、6 份文章源文件校验值和 7 处评论挂载。记录只读检查范围，未导出评论。
- 本次仅维护仓库文档与参照文件。未更改站点源码、文章、静态资源、CMS、评论服务或发布流程。

## 2026-12-29 · V1.0 现代日系极简版

[基准源码 ee91bea](https://github.com/Seija2023/Seija2023.github.io/tree/ee91beae3e0d9f6b1794f62281d4a60ed79feff0) · [发布记录](https://github.com/Seija2023/Seija2023.github.io/actions/runs/52508351227) · [前序导航与阅读布局整理](https://github.com/Seija2023/Seija2023.github.io/commit/1e6fb8e544c2653cb3a6796a395b540791487a40)

- 首页采用摄影双栏、手写站名及橄榄枝叶，手机端折为单栏。归档、正文、项目、关于和留言页使用同一组字体、配色及留白规则。
- 首页两张摄影图与正文原图分开处理，保留文章内容、原链接和外部 Waline 评论关联。

## 后续记法

新条目置顶，写明日期、版本或“未发布”、改动级别与范围、理由、影响、提交或 PR、双端验证及部署状态。未完成的验证明确标注。可在后续交接中补充上线记录，不为补写本次提交自己的 SHA 再触发一次站点发布。

| 变化范围 | 编号示例 |
| --- | --- |
| 修正现有行为，保留设计和功能范围 | V1.0.1 |
| 延续现有设计，新增栏目或完整功能 | V1.1 |
| 经确认的全新视觉体系或重大架构调整 | V2.0 |

上表为命名示例。例行发文和维护文档不自动升版，L1–L5 描述影响范围。
