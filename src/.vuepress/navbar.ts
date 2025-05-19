import { navbar } from "vuepress-theme-hope";

export default navbar([
  "/",
  "/knowledge/",
  "/problemLog/",
  "/interview/",
  {
    text: "工具",
    icon: "fluent:toolbox-12-filled",
    prefix: "/tools/",
    children: [
      {
        text: "在线工具",
        children: [
          { text: "Json工具", link: "https://www.json.cn/" },
          { text: "base64编解码", link: "https://www.jyshare.com/front-end/693/" },
          { text: "时间戳转换", link: "https://www.beijing-time.org/shijianchuo/" },
          { text: "unicode转换", link: "https://www.fulimama.com/unicode/" },
          { text: "正则表达式", link: "https://www.sojson.com/regex/" },
          { text: "md5加密", link: "https://www.toolkk.com/tools/md5-encrypt" },
          { text: "流程图工具", link: "https://app.diagrams.net/" },
          { text: "二维码", link: "https://cli.im/" },
          { text: "文本对比", link: "https://www.jyshare.com/front-end/8006/" },
        ],
      },
    ],
  },
  {
    text: "V2 文档",
    icon: "book",
    link: "https://theme-hope.vuejs.press/zh/",
  },
]);
