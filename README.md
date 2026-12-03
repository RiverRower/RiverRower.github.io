# blogs

个人技术博客「行舟」，基于 VuePress 2 + vuepress-theme-hope 构建，线上地址：https://riverrower.github.io

## 环境要求

- Node.js 20+
- npm 10+（`package.json` 已声明 `packageManager`，启用 corepack 时会自动对齐）

## 常用命令

```bash
npm install        # 安装依赖
npm run docs:dev   # 本地开发，默认 http://localhost:8080
npm run docs:build # 构建静态站点，产物在 src/.vuepress/dist
```

只改了主题或配置、本地样式异常时，用 `npm run docs:clean-dev` 清缓存后重启。

## 目录结构

```
src/
├── README.md            首页（layout: BlogHome）
├── intro.md             个人介绍页
├── knowledge/           知识库：Web / TypeScript / Docker / DesignMode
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
  - Docker
---
```

分类名使用固定写法：`Web`、`TypeScript`、`Docker`、`DesignMode`、`Java`，以及栏目级的中文分类 `知识库`、`面试指南`、`线上问题记录`。目录索引页额外加 `index: false`，避免出现在文章列表里。

## 部署

推送到 `main` 后，GitHub Actions（`.github/workflows/deploy-docs.yml`）会构建并推送到 `gh-pages` 分支。

仓库设置里需要把 Pages 的发布源设为「Deploy from a branch → gh-pages → /(root)」。

## 待办

- `src/knowledge/Docker/docker入门.md` 单篇 11 万字符、产出页面约 670KB，需要按「安装 / 镜像 / 容器 / 网络 / 数据卷 / Compose」拆成多篇。
- `interview/base/`、`knowledge/DesignMode/PrototypePattern.md`、`problemLog/` 目前是空页，待补内容；在补齐前可加 `index: false` 避免出现在文章列表。

## 依赖说明

`package.json` 中的 `overrides` 把 `@vuepress/helper` 钉在 `2.0.0-rc.94`：`vuepress-theme-hope@2.0.0-rc.82` 依赖它导出的 `getRootLang`，而 npm 会为该主题装一个面向 VuePress 新版线的嵌套副本，导致构建报 `does not provide an export named 'getRootLang'`。

升级 `vuepress-theme-hope` 或 `vuepress` 时，需要同步确认该限制是否仍然成立，确认后删掉这条 `overrides`。
