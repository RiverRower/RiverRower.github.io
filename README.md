# blogs

个人技术博客「行舟」，基于 VuePress 2 + vuepress-theme-hope 构建，线上地址：https://riverrower.github.io

## 环境要求

- Node.js 20+
- npm 10+（`package.json` 已声明 `packageManager`，启用 corepack 时会自动对齐）

## 常用命令

```bash
npm install          # 安装依赖
npm run docs:dev     # 本地开发，默认 http://localhost:8080
npm run docs:build   # 构建静态站点，产物在 src/.vuepress/dist
npm run docs:icons   # 重新生成离线图标清单（新增图标后必跑）
```

只改了主题或配置、本地样式异常时，用 `npm run docs:clean-dev` 清缓存后重启。

## 目录结构

```
src/
├── README.md            首页（layout: BlogHome）
├── intro.md             个人介绍页
├── knowledge/           知识库：Web / TypeScript / MySQL / Redis / Linux / Nginx / Gradle / Docker / DesignMode
├── interview/           面试指南
├── problemLog/          线上问题记录
└── .vuepress/
    ├── config.ts        站点配置（标题、语言、base）
    ├── theme.ts         主题配置（域名、仓库、Markdown 能力、插件）
    ├── navbar.ts        顶部导航
    ├── sidebar.ts       侧边栏
    ├── styles/          自定义样式
    └── public/          静态资源（logo、favicon、封面图）
```

## 写新文章

在对应目录新建 `.md`，文件头带 `title` / `icon` / `category`：

```yaml
---
title: 文章标题
icon: laptop-code
category:
  - 工程与运维
  - Docker
---
```

`category` 统一写两级：

- 一级是领域分组，只用四个值：`前端`、`数据存储`、`工程与运维`、`设计模式`；
- 二级是专题：`Web`、`TypeScript`、`MySQL`、`Redis`、`Linux`、`Nginx`、`Gradle`、`Docker`、`DesignMode`。

这样 `/category/前端/` 这类一级分类页会自动聚合该领域下的全部文章，侧边栏也按同一套分组折叠。新增专题时不需要改侧边栏结构，挂到已有领域下即可。栏目级分类（`知识库`、`面试指南`、`线上问题记录`）保持中文不变。目录索引页额外加 `index: false`。

## 图标

图标来自 Iconify 图标库，名称写成 `图标集:图标名`（如 `logos:docker-icon`），省略前缀时默认补 `fa6-solid:`。

图标运行时和图标数据都在本地打包，不请求任何 CDN：

- 运行配置见 `src/.vuepress/theme.ts` 的 `plugins.icon`：`type: "iconify"` 指定渲染成 `<iconify-icon>`，`assets: false` 关掉插件默认的资源注入（否则会注入 jsdelivr 上的运行时）。
- 图标数据在 `src/.vuepress/client.ts` 中通过 `addCollection` 离线注册，数据来自 `src/.vuepress/icons.ts`。
- `icons.ts` 由 `scripts/build-icons.mjs` 扫描全站图标后生成，只打包实际用到的图标（26 个约 22KB）。

**新增文章用了新图标后，必须执行 `npm run docs:icons` 重新生成 `icons.ts`，否则该图标无法离线解析，会尝试回落到 `api.iconify.design`。**

## 外链图片

`src/.vuepress/config.ts` 里给全站加了 `<meta name="referrer" content="no-referrer">`。语雀图床（`cdn.nlark.com`）开了防盗链，带本站 Referer 请求会返回 403，去掉 Referer 才是 200，所以这是 Gradle / Nginx / Redis / Linux 四篇里 169 张语雀配图能显示的前提。删掉这条 meta，这些图会全部变成裂图。

## 侧边栏多组展开

主题默认是手风琴：展开一个分组会收起其他分组，且没有配置项可关。`scripts/patch-theme-sidebar.mjs` 对主题预打包产物做定点替换，把展开状态从单个索引改成集合，多个分组可以同时展开；脚本挂在 `postinstall` 上，`npm install` / `npm ci` 后自动执行，已打过会跳过。

升级 `vuepress-theme-hope` 后如果脚本提示「片段缺失」，说明打包结构变了，补丁会被跳过（侧边栏退回手风琴行为，不影响构建），需要重新对照新产物调整替换片段。

## 部署

推送到 `main` 后，GitHub Actions（`.github/workflows/deploy-docs.yml`）会构建并推送到 `gh-pages` 分支。

仓库设置里需要把 Pages 的发布源设为「Deploy from a branch → gh-pages → /(root)」。

## 待办

- `src/knowledge/Docker/docker入门.md` 单篇 11 万字符、产出页面约 670KB，需要按「安装 / 镜像 / 容器 / 网络 / 数据卷 / Compose」拆成多篇。
- `interview/base/`、`knowledge/DesignMode/PrototypePattern.md`、`problemLog/` 目前是空页，待补内容；在补齐前可加 `index: false` 避免出现在文章列表。
- `knowledge/MySQL/MySQL基础.md` 有 2 处配图原文件缺失（原 Typora 路径 `typora_image/`），源码里留了注释占位，待补图。
- `knowledge/Gradle`、`Nginx`、`Redis`、`Linux` 四篇的配图仍指向语雀 CDN（`cdn.nlark.com`，共 169 张），CDN 失效或限流时需要本地化到各自 `images/` 目录。

## 依赖说明

`package.json` 中的 `overrides` 把 `@vuepress/helper` 钉在 `2.0.0-rc.94`：`vuepress-theme-hope@2.0.0-rc.82` 依赖它导出的 `getRootLang`，而 npm 会为该主题装一个面向 VuePress 新版线的嵌套副本，导致构建报 `does not provide an export named 'getRootLang'`。

升级 `vuepress-theme-hope` 或 `vuepress` 时，需要同步确认该限制是否仍然成立，确认后删掉这条 `overrides`。
