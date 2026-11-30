// Build: sync tokens → bundle JS → bundle CSS → generate the skill's token reference.
import { build } from "esbuild";
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseTokenCss } from "../src/tokens/parse.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(await fs.readFile(path.join(root, "package.json"), "utf8"));
const LAYERS = [
  { id: "primitives", title: "Layer 1 · Primitives" },
  { id: "semantic", title: "Layer 2 · Semantic" },
  { id: "components", title: "Layer 3 · Component" },
];

// The workspace-level tokens/ folder is the source of truth. Override with ICS_TOKENS_DIR.
const sourceTokens = process.env.ICS_TOKENS_DIR || path.resolve(root, "../../tokens");
const pkgTokens = path.join(root, "tokens");
const dist = path.join(root, "dist");

// 1. Sync tokens into the package (skipped when building from a published tarball).
await fs.mkdir(pkgTokens, { recursive: true });
if (existsSync(sourceTokens)) {
  for (const { id } of LAYERS) {
    await fs.copyFile(path.join(sourceTokens, `${id}.css`), path.join(pkgTokens, `${id}.css`));
  }
  console.log(`✓ tokens synced from ${path.relative(root, sourceTokens)}`);
} else {
  console.log("• token source not found, using packaged tokens/");
}

// 2. JS bundle (React stays external).
await fs.rm(dist, { recursive: true, force: true });
await build({
  entryPoints: [path.join(root, "src/index.js")],
  outfile: path.join(dist, "index.js"),
  bundle: true,
  format: "esm",
  platform: "neutral",
  target: "es2020",
  jsx: "automatic",
  loader: { ".jsx": "jsx" },
  external: ["react", "react-dom", "react/jsx-runtime"],
  sourcemap: true,
  legalComments: "none",
  banner: { js: `/* ${pkg.name} v${pkg.version} */` },
});
console.log("✓ dist/index.js");

// 3. CSS: components-only, and an all-in-one bundle (tokens in dependency order + components).
//    esbuild collected every co-located component CSS file (import "./X.css") into dist/index.css.
const read = (p) => fs.readFile(p, "utf8");
const perComponentCss = path.join(dist, "index.css");
const componentsCss = [
  await read(path.join(root, "src/styles/components.css")),
  existsSync(perComponentCss) ? await read(perComponentCss) : "",
].join("\n\n");
await fs.rm(perComponentCss, { force: true });
await fs.rm(`${perComponentCss}.map`, { force: true });
await fs.writeFile(path.join(dist, "components.css"), componentsCss);
const tokenCss = await Promise.all(LAYERS.map(({ id }) => read(path.join(pkgTokens, `${id}.css`))));
await fs.writeFile(
  path.join(dist, "styles.css"),
  [`/* ${pkg.name} v${pkg.version} — tokens (primitives → semantic → components) + component styles */`, ...tokenCss, componentsCss].join("\n\n")
);
console.log("✓ dist/styles.css, dist/components.css");

// 4. Skill reference: every token, generated from the CSS so it never drifts.
const esc = (s) => s.replace(/\|/g, "\\|");
let md = `# Token reference\n\nGenerated from \`tokens/*.css\` by \`scripts/build.mjs\` (v${pkg.version}). Do not edit by hand.\n`;
let total = 0;
for (const { id, title } of LAYERS) {
  const scopes = parseTokenCss(await read(path.join(pkgTokens, `${id}.css`)), id);
  const count = scopes.reduce((n, s) => n + s.groups.reduce((m, g) => m + g.tokens.length, 0), 0);
  total += count;
  md += `\n## ${title} — \`tokens/${id}.css\` (${count} tokens)\n`;
  for (const scope of scopes) {
    if (scopes.length > 1) md += `\n### ${scope.label} — \`${scope.selector}\`\n`;
    for (const g of scope.groups) {
      md += `\n${scopes.length > 1 ? "####" : "###"} ${g.name}\n\n| Token | Value | Note |\n|---|---|---|\n`;
      for (const t of g.tokens) md += `| \`${t.name}\` | \`${esc(t.raw)}\` | ${esc(t.note)} |\n`;
    }
  }
}
await fs.writeFile(path.join(root, "skill/references/tokens.md"), md);
console.log(`✓ skill/references/tokens.md (${total} tokens)`);

// 5. Icon list: check the catalog matches Icon.jsx exactly, then write the skill reference.
const { ICON_CATALOG, ICON_CATEGORIES } = await import("../src/components/iconCatalog.js");
const iconSrc = await read(path.join(root, "src/components/Icon.jsx"));
const defined = [...iconSrc.slice(iconSrc.indexOf("const PATHS"), iconSrc.indexOf("};")).matchAll(/^\s{2}(\w+):/gm)].map((m) => m[1]);
const listed = ICON_CATALOG.map((i) => i.name);
const missing = defined.filter((n) => !listed.includes(n));
const extra = listed.filter((n) => !defined.includes(n));
const dupes = listed.filter((n, i) => listed.indexOf(n) !== i);
if (missing.length || extra.length || dupes.length) {
  throw new Error(
    `iconCatalog.js is out of sync with Icon.jsx — missing: [${missing}] extra: [${extra}] duplicates: [${dupes}]`
  );
}
let iconMd = `# Icon list\n\nGenerated from \`src/components/iconCatalog.js\` (v${pkg.version}). ${ICON_CATALOG.length} icons, Lucide-style 24px strokes in \`currentColor\`.\n\nUsage: \`<Icon name="ship" size={16} />\`. To add an icon, add its path to \`Icon.jsx\` **and** an entry to \`iconCatalog.js\`. The build fails if they differ.\n`;
for (const cat of ICON_CATEGORIES) {
  const items = ICON_CATALOG.filter((i) => i.category === cat);
  iconMd += `\n## ${cat} (${items.length})\n\n`;
  for (const i of items) {
    const lucide = i.lucide ? `Lucide \`${i.lucide}\`` : "custom";
    iconMd += `- **\`${i.name}\`**: ${lucide}. ${i.usedIn.length ? `Used in: ${i.usedIn.join("; ")}` : "_Not used yet_"}\n`;
  }
}
await fs.writeFile(path.join(root, "skill/references/icons.md"), iconMd);
console.log(`✓ skill/references/icons.md (${ICON_CATALOG.length} icons, catalog in sync)`);
