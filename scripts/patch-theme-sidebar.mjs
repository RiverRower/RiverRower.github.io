// 让侧边栏分组可以同时展开多个（主题默认是手风琴：打开一组会关掉其他组）。
// 主题把客户端组件预打包进 lib/bundle/<chunk>.js，无法用别名或插件替换，
// 因此这里对打包产物做定点替换，并在 npm install / npm ci 后自动执行。
//
// 升级 vuepress-theme-hope 后若替换失败，脚本会打印警告并跳过（不会中断安装），
// 此时侧边栏退回主题默认的手风琴行为。
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";

const bundleDir = "node_modules/vuepress-theme-hope/lib/bundle";

const PATCHES = [
  {
    name: "展开状态改为集合",
    from: "r=w(-1),o=n=>{r.value=n===r.value?-1:n}",
    to: "r=w(new Set),o=n=>{const s=new Set(r.value);s.has(n)?s.delete(n):s.add(n),r.value=s}",
  },
  {
    name: "路由变化时累加展开项",
    from: "const n=e.config.findIndex(s=>oe(t,s));r.value=n",
    to: "const n=e.config.findIndex(s=>oe(t,s));if(n>=0){const s=new Set(r.value);s.add(n),r.value=s}",
  },
  {
    name: "分组展开判断",
    from: "open:s===r.value",
    to: "open:r.value.has(s)",
  },
  {
    name: "添加校验标记",
    from: 'class:"vp-sidebar-links"',
    to: 'class:"vp-sidebar-links","data-multi-open":"true"',
  },
];

const findChunk = () => {
  for (const name of readdirSync(bundleDir)) {
    if (!name.endsWith(".js")) continue;

    const file = join(bundleDir, name);
    if (!statSync(file).isFile()) continue;

    const text = readFileSync(file, "utf8");
    if (text.includes('name:"SidebarLinks"')) return { file, text };
  }
  return null;
};

const target = findChunk();

if (!target) {
  console.warn("[patch-theme-sidebar] 未找到 SidebarLinks 打包产物，跳过");
  process.exit(0);
}

if (target.text.includes('"data-multi-open"')) {
  console.log("[patch-theme-sidebar] 已打过补丁，跳过");
  process.exit(0);
}

let text = target.text;

for (const { name, from, to } of PATCHES) {
  if (!text.includes(from)) {
    console.warn(
      `[patch-theme-sidebar] 片段缺失（${name}），主题可能已升级，跳过补丁；侧边栏回到手风琴行为`,
    );
    process.exit(0);
  }

  if (text.split(from).length - 1 !== 1) {
    console.warn(`[patch-theme-sidebar] 片段出现多次（${name}），跳过补丁`);
    process.exit(0);
  }

  text = text.replace(from, to);
}

writeFileSync(target.file, text, "utf8");
console.log(`[patch-theme-sidebar] 已应用多组同时展开补丁：${target.file}`);
