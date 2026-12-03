import { defineClientConfig } from "vuepress/client";
import { addCollection } from "iconify-icon";

// 离线注册图标数据，避免运行时请求 api.iconify.design
import { collections } from "./icons.js";

collections.forEach((collection) => addCollection(collection));

export default defineClientConfig({});
