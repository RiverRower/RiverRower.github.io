// 扫描 src 下用到图标名，从已安装的 @iconify-json 图标集中抽取，生成 .vuepress/icons.ts
// 新增图标后执行：npm run docs:icons
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(root, "src");
const defaultPrefix = "fa6-solid";

const SKIP = new Set(["node_modules", ".temp", ".cache", "dist", "public"]);

const walk = (dir, out = []) => {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) walk(p, out);
    else if ([".md", ".ts", ".yml", ".yaml"].includes(extname(p))) out.push(p);
  }
  return out;
};

const used = new Set();
for (const file of walk(srcDir)) {
  const text = readFileSync(file, "utf8");
  // 兼容 frontmatter（icon: x）、配置对象（icon: "x",）与列表项（- icon: x）
  for (const m of text.matchAll(/^\s*(?:-\s*)?icon:\s*["'`]?([^\s#,"'`{}]+)["'`]?\s*,?\s*$/gm)) {
    let name = m[1];
    if (/^https?:\/\//.test(name)) continue;
    if (!name.includes(":")) name = `${defaultPrefix}:${name}`;
    used.add(name);
  }
}

const byPrefix = new Map();
for (const name of used) {
  const [prefix, icon] = name.split(":");
  if (!prefix || !icon) continue;
  if (!byPrefix.has(prefix)) byPrefix.set(prefix, new Set());
  byPrefix.get(prefix).add(icon);
}

const collections = [];
const missing = [];
for (const [prefix, names] of byPrefix) {
  let data;
  try {
    data = JSON.parse(readFileSync(join(root, "node_modules", "@iconify-json", prefix, "icons.json"), "utf8"));
  } catch {
    missing.push(`${prefix}:* (图标集未安装)`);
    continue;
  }
  const icons = {};
  const aliases = {};
  for (const name of names) {
    if (data.icons?.[name]) icons[name] = data.icons[name];
    else if (data.aliases?.[name]) {
      aliases[name] = data.aliases[name];
      const parent = data.aliases[name].parent;
      if (parent && data.icons?.[parent]) icons[parent] = data.icons[parent];
    } else missing.push(`${prefix}:${name}`);
  }
  collections.push({
    prefix,
    ...(data.width ? { width: data.width } : {}),
    ...(data.height ? { height: data.height } : {}),
    icons,
    ...(Object.keys(aliases).length ? { aliases } : {}),
  });
}

const total = collections.reduce((n, c) => n + Object.keys(c.icons).length, 0);
const body = `// 由 scripts/build-icons.mjs 生成，请勿手工编辑
export const collections = ${JSON.stringify(collections)} as const;
`;
writeFileSync(join(srcDir, ".vuepress", "icons.ts"), body, "utf8");

console.log(`图标集合：${collections.length} 个，图标：${total} 个`);
if (missing.length) console.log(`未找到：${missing.join(", ")}`);
