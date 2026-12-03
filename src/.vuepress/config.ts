import { defineUserConfig } from "vuepress";

import theme from "./theme.js";

export default defineUserConfig({
  base: "/",

  lang: "zh-CN",
  title: "行舟",
  description: "个人博客",

  head: [
    // 语雀图床有防盗链：带本站 Referer 会返回 403，去掉 Referer 才能显示外链图片
    ["meta", { name: "referrer", content: "no-referrer" }],
  ],

  theme,

  // 和 PWA 一起启用
  // shouldPrefetch: false,
});
