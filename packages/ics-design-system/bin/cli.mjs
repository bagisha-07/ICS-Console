#!/usr/bin/env node
// ics-design-system CLI — installs the agent skill and copies token files into a project.
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const pkgRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(await fs.readFile(path.join(pkgRoot, "package.json"), "utf8"));
const SKILL_NAME = "ics-design-system";

const HELP = `${pkg.name} v${pkg.version}

Usage:
  npx ics-design-system skill install [--claude] [--cursor] [--dir <project>]
      Copy the agent skill into <project>/.claude/skills/${SKILL_NAME}
      and/or <project>/.cursor/skills/${SKILL_NAME}. Default: both, current directory.

  npx ics-design-system tokens copy [<dest>] [--force]
      Copy primitives.css, semantic.css and components.css into <dest> (default ./tokens).

  npx ics-design-system --version | --help
`;

function flag(args, name) {
  const i = args.indexOf(name);
  if (i === -1) return undefined;
  args.splice(i, 1);
  return true;
}
function option(args, name) {
  const i = args.indexOf(name);
  if (i === -1) return undefined;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
}

async function installSkill(args) {
  const dir = path.resolve(option(args, "--dir") || process.cwd());
  let claude = flag(args, "--claude");
  let cursor = flag(args, "--cursor");
  if (!claude && !cursor) claude = cursor = true;
  const src = path.join(pkgRoot, "skill");
  const targets = [claude && ".claude", cursor && ".cursor"].filter(Boolean);
  for (const t of targets) {
    const dest = path.join(dir, t, "skills", SKILL_NAME);
    await fs.rm(dest, { recursive: true, force: true }); // replaces only this skill's own folder
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.cp(src, dest, { recursive: true });
    console.log(`✓ skill installed → ${path.relative(process.cwd(), dest) || dest}`);
  }
}

async function copyTokens(args) {
  const force = flag(args, "--force");
  const dest = path.resolve(args[0] || "tokens");
  await fs.mkdir(dest, { recursive: true });
  for (const f of ["primitives.css", "semantic.css", "components.css"]) {
    const to = path.join(dest, f);
    if (existsSync(to) && !force) {
      console.log(`• skipped ${path.relative(process.cwd(), to)} (exists, use --force to overwrite)`);
      continue;
    }
    await fs.copyFile(path.join(pkgRoot, "tokens", f), to);
    console.log(`✓ ${path.relative(process.cwd(), to)}`);
  }
}

const args = process.argv.slice(2);
const [cmd, sub] = args;
try {
  if (!cmd || cmd === "--help" || cmd === "-h" || cmd === "help") console.log(HELP);
  else if (cmd === "--version" || cmd === "-v") console.log(pkg.version);
  else if (cmd === "skill" && sub === "install") await installSkill(args.slice(2));
  else if (cmd === "tokens" && sub === "copy") await copyTokens(args.slice(2));
  else {
    console.error(`Unknown command: ${args.join(" ")}\n\n${HELP}`);
    process.exit(1);
  }
} catch (err) {
  console.error(`✗ ${err.message}`);
  process.exit(1);
}
