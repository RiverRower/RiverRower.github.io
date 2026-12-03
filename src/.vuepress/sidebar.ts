import { sidebar } from "vuepress-theme-hope";

export default sidebar({
  "/": [
    "",
  ],
  "/knowledge/": [
    {
      text: "前端基础",
      icon: "logos:javascript",
      prefix: "web/",
      link: "web/",
      children: "structure",
    },
    {
      text: "TypeScript",
      icon: "logos:typescript-icon",
      prefix: "TypeScript/",
      link: "TypeScript/",
      children: "structure",
    },
    {
      text: "MySQL",
      icon: "material-symbols:database",
      prefix: "MySQL/",
      link: "MySQL/",
      children: "structure",
    },
    {
      text: "Redis",
      icon: "logos:redis",
      prefix: "Redis/",
      link: "Redis/",
      children: "structure",
    },
    {
      text: "Nginx",
      icon: "logos:nginx",
      prefix: "Nginx/",
      link: "Nginx/",
      children: "structure",
    },
    {
      text: "Gradle",
      icon: "logos:gradle",
      prefix: "Gradle/",
      link: "Gradle/",
      children: "structure",
    },
    {
      text: "Docker",
      icon: "logos:docker-icon",
      prefix: "Docker/",
      link: "Docker/",
      children: "structure",
    },
    {
      text: "DesignMode",
      icon: "carbon:idea",
      prefix: "DesignMode/",
      link: "DesignMode/",
      children: "structure",
    },
  ],
  "/problemLog/": "structure",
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
