# V1.0 实景与设计稿

[维护总则](../../../AGENTS.md) · [设计细节](../../../DESIGN.md) · [网址及文章校验](routes.md) · [工作流程](../../../WORKFLOW.md)

基准取自 [2026-12-29 上线的源码 ee91bea](https://github.com/Seija2023/Seija2023.github.io/tree/ee91beae3e0d9f6b1794f62281d4a60ed79feff0) 和[对应的 Pages 部署](https://github.com/Seija2023/Seija2023.github.io/actions/runs/52508351227)。2027-01-01 从正式站直接截取以下六张浅色界面。桌面使用 1440 × 960 CSS 像素视口，手机布局使用桌面浏览器的 390 × 844 响应式视口，未使用实体手机。图片保留浏览器原始输出。

## 先看实景

点击图片或下方文件尺寸链接可看原图。表内尺寸为 JPEG 文件的实际像素。整页截图高度随内容伸展，浏览器的滚动条和截图缩放会使像素尺寸与 CSS 视口略有不同。

| 页面 | 电脑端 | 手机布局 |
| --- | --- | --- |
| [首页](https://seija2023.github.io/) · 整页 | [![桌面首页双栏](home-desktop.jpg)](home-desktop.jpg) [1424 × 986](home-desktop.jpg) | [![手机首页单栏](home-mobile.jpg)](home-mobile.jpg) [374 × 1264](home-mobile.jpg) |
| [文章归档](https://seija2023.github.io/archives/) · 整页 | [![桌面归档](archives-desktop.jpg)](archives-desktop.jpg) [1424 × 960](archives-desktop.jpg) | [![手机归档](archives-mobile.jpg)](archives-mobile.jpg) [374 × 844](archives-mobile.jpg) |
| [长文](https://seija2023.github.io/blog/2026-11-26-acgn-meme-localization/) · 首屏 | [![桌面文章首屏](article-desktop.jpg)](article-desktop.jpg) [1425 × 950](article-desktop.jpg) | [![手机文章首屏](article-mobile.jpg)](article-mobile.jpg) [375 × 812](article-mobile.jpg) |

- **首页**看签名与工具按钮的位置、导航换行、枝叶、封面 3∶2 裁切、标题层次、摘要和页脚。图片、日期、文章数量和版权年份可随发布变化。
- **归档**看分类切换、年份、长标题的换行和站点记录的折叠状态。手机端年份在条目上方，右侧箭头隐藏。
- **长文**看阅读栏、目录的初始状态、首图与正文的关系。桌面文字环绕首图，手机首图通栏。截图止于首屏，未收录访客留言，目录跳转、文章末尾和评论需要单独检查。

## 第三套首页设计稿

[查看选定的原始效果图 · 1536 × 1024](concept-c.png)

![现代日系极简版原始设计稿](concept-c.png)

原稿用于理解构图、色调和留白。实际发布后的签名、封面、文案、字号和折行以上方实景及对应源码为准。不要把示意文字写回文章，也不要将整幅效果图用作页面背景。

## 后续怎么比较

1. 在相同视口和主题下打开本次修改前后的页面，等待字体、首屏图片就绪，保持滚动位置与交互状态一致。
2. 先看本次需求涉及的差异，再看相邻组件和另一端。把内容更新、系统字体、滚动条造成的差异与非预期布局变化分开记录。
3. V1.0 文件保留原样。新设计经确认后另建版本目录，记录对应代码、正式网址、日期、主题、视口、截图范围和改变原因，并从变更记录链接过去。不要把带有访客或管理信息的画面入库。
