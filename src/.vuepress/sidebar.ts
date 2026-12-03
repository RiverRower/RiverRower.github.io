import { sidebar } from "vuepress-theme-hope";

export default sidebar({
  "/": [
    "",
  ],
  "/knowledge/": [
    {
      text: "前端",
      icon: "logos:javascript",
      link: "/category/前端/",
      collapsible: true,
      children: [
        {
          text: "Web 基础",
          icon: "logos:html-5",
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
      ],
    },
    {
      text: "数据存储",
      icon: "material-symbols:database",
      link: "/category/数据存储/",
      collapsible: true,
      children: [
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
      ],
    },
    {
      text: "工程与运维",
      icon: "fluent:toolbox-12-filled",
      link: "/category/工程与运维/",
      collapsible: true,
      children: [
        {
          text: "Linux",
          icon: "logos:linux-tux",
          prefix: "Linux/",
          link: "Linux/",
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
      ],
    },
    {
      text: "设计模式",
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
