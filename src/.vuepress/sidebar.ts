import { sidebar } from "vuepress-theme-hope";

export default sidebar({
  "/": [
    "",
  ],
  "/knowledge/": [
    {
      text: "前端基础",
      icon: "book",
      prefix: "web/",
      link: "web/",
      children: "structure",
    },
    {
      text: "TypeScript",
      icon: "book",
      prefix: "TypeScript/",
      link: "TypeScript/",
      children: "structure",
    },
    {
      text: "Docker",
      icon: "book",
      prefix: "Docker/",
      link: "Docker/",
      children: "structure",
    },
    {
      text: "DesignMode",
      icon: "book",
      prefix: "DesignMode/",
      link: "DesignMode/",
      children: "structure",
    },
  ],
  "/problemLog/": [],
  "/interview/": [
    {
      text: "JAVA",
      icon: "dashicons:screenoptions",
      prefix: "base/",
      link: "base/",
      children: "structure",
    },
  ]
});
