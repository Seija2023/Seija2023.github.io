# V1.0 网址与文章核对表

[返回基准说明](README.md) · [基准提交 ee91bea](https://github.com/Seija2023/Seija2023.github.io/commit/ee91beae3e0d9f6b1794f62281d4a60ed79feff0) · 2027-01-01 核对

## 公开页面

[站点地图索引](https://seija2023.github.io/sitemap-index.xml) 指向 [sitemap-0.xml](https://seija2023.github.io/sitemap-0.xml)。当时共有 37 个页面，含 7 个主入口、6 篇文章、4 个分类和 20 个标签。清单按解码后的路径排序，保留大小写、空格、感叹号和末尾斜杠。访问时将空格编码为 `%20`，保留路径中的 `/`。

```text
/
/about/
/archives/
/blog/2026-10-30-music-listening-top100/
/blog/2026-11-26-acgn-meme-localization/
/blog/life-notes/
/blog/technology-notes/
/blog/welcome/
/blog/测试页面/
/categories/技术分享/
/categories/生活记录/
/categories/站点公告/
/categories/闲聊杂谈/
/guestbook/
/life/
/projects/
/tags/ACGN/
/tags/Ave Mujica/
/tags/BanG Dream!/
/tags/MyGO!!!!!/
/tags/世界计划/
/tags/东方Project/
/tags/互联网文化/
/tags/关于本站/
/tags/博客/
/tags/听歌记录/
/tags/学习笔记/
/tags/技术/
/tags/数据分析/
/tags/旅行/
/tags/生活/
/tags/网易云音乐/
/tags/调研报告/
/tags/赛马娘/
/tags/跨文化传播/
/tags/音乐/
/tech/
```

- 错误页另计为 [`/404.html`](https://seija2023.github.io/404.html)，生成文件是 `dist/404.html`，带有 `noindex`。检查一个确实不存在的地址时，应收到 HTTP 404 和自定义错误页。
- 另查 [RSS](https://seija2023.github.io/rss.xml)、[站内搜索索引](https://seija2023.github.io/search.json) 和 [robots.txt](https://seija2023.github.io/robots.txt)。项目页链接的 `/gomoku-web/` 属于独立项目。

## 文章与评论

以下源文件名均相对于 [src/content/blog/](../../../src/content/blog/)。6 条文章路径和 [留言板](https://seija2023.github.io/guestbook/) 共 7 处使用 Waline。本次只读检查中，37 个页面和直接访问的错误页均返回 HTTP 200，规范地址与所列路径一致。7 个评论入口的 HTML 均含 Waline 挂载点和原服务地址。此结果不包含数据库核验。

| 文件名 | 固定地址 | 入口 |
| --- | --- | --- |
| `2026-10-30-music-listening-top100.md` | [`/blog/2026-10-30-music-listening-top100/`](https://seija2023.github.io/blog/2026-10-30-music-listening-top100/) | 首页、归档 |
| `2026-11-26-acgn-meme-localization.md` | [`/blog/2026-11-26-acgn-meme-localization/`](https://seija2023.github.io/blog/2026-11-26-acgn-meme-localization/) | 首页、归档 |
| `life-notes.md` | [`/blog/life-notes/`](https://seija2023.github.io/blog/life-notes/) | 归档的“站点记录” |
| `technology-notes.md` | [`/blog/technology-notes/`](https://seija2023.github.io/blog/technology-notes/) | 归档的“站点记录” |
| `welcome.md` | [`/blog/welcome/`](https://seija2023.github.io/blog/welcome/) | 归档的“站点记录” |
| `测试页面.md` | [`/blog/测试页面/`](https://seija2023.github.io/blog/%E6%B5%8B%E8%AF%95%E9%A1%B5%E9%9D%A2/) | 可直达，首页、归档列表、RSS 与站内搜索不展示 |

### 源文件 SHA-256

校验对象为基准提交中的原始文件字节，含元数据和换行。以下路径相对于仓库根目录。

```text
4fdffa0a9fe5eeccb2de6cf43d7548fe73f3ba2698a981339ac861c78d4a2030  src/content/blog/2026-10-30-music-listening-top100.md
f8e6ee0887b93900544bdf61949fc7d9a82120771ee643b14f382a4940709849  src/content/blog/2026-11-26-acgn-meme-localization.md
2110da9641f15c56279c0dab65215a73b97122b410817ec81d3e533e04fcc1de  src/content/blog/life-notes.md
d6cf5034065de399f2f922ccf5dbe67daa4a9a519f0a856e06fde92c9b86f638  src/content/blog/technology-notes.md
951cedfc451973452adb8384862048221106eba6a849727efb965869c450a569  src/content/blog/welcome.md
a752fcd64c41f9354a8b7c40ca6c13de2949896162471c5a6497abf7307d8075  src/content/blog/测试页面.md
```

## 如何复查

1. 在有 GNU Coreutils 的环境中，从仓库根目录执行下列命令可直接核对工作区中的六篇原文。检出时的换行转换也会影响结果。

   ```sh
   grep -E '^[0-9a-f]{64}  src/content/blog/' docs/references/v1.0/routes.md | sha256sum -c -
   ```

2. 先比较本次改动前后的页面路径集合，再对照 V1.0 找历史缺口。解析站点地图索引指向的**全部**分片，将每条 `loc` 提取路径、解码一次、去重并排序。逐条检查缺失、重定向和规范地址（`canonical`）。新增文章、分类、标签及分页会自然改变数量。
3. 在仓库根目录执行下列命令，核对受影响的文章及原图。第一行只比较两次 Git 提交，第二行比较当前工作区、暂存区与当前提交中已跟踪的文件。另查未跟踪文件。已批准的编辑可有差异，保留此历史快照。

   ```sh
   git diff --name-status ee91beae3e0d9f6b1794f62281d4a60ed79feff0 HEAD -- src/content/blog public/images/posts
   git diff --name-status HEAD -- src/content/blog public/images/posts
   git status --short -- src/content/blog public/images/posts
   ```

4. 在原网址检查正文、标题锚点、图片和链接，再核对 `#comments.waline-comment`、评论服务地址、实际加载的表单和已有公开留言。挂载点只能证明模板保留了入口。评论内容在外部服务，核对时不发送测试评论，不把访客资料写入仓库。
