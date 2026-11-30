// Parses an ICS token CSS file into: scope (selector block) → group (comment heading) → token.
// Pure JS (no DOM) so it runs in the browser explorer and in Node build scripts.
//
// File conventions it relies on:
//   /* ---------- Group name ---------- */   → starts a group (text in "(...)" is dropped)
//   /* Sub group */                           → own-line comment also starts a group
//   --token-name: value; /* note */           → token with optional trailing note

function scopeLabel(selector, layerId) {
  if (selector.startsWith("@theme")) return "Tailwind v4 bridge (@theme inline)";
  const root = selector.includes(":root");
  const dark = selector.includes(".dark");
  if (root && dark) return "All themes (:root, .dark)";
  if (dark) return "Dark theme (.dark)";
  return layerId === "semantic" ? "Light theme (:root)" : ":root";
}

function bridgeGroup(name) {
  if (name.startsWith("--color-")) return "Colors";
  if (name.startsWith("--radius")) return "Radius";
  return "Fonts";
}

/**
 * @param {string} text   CSS source
 * @param {string} layerId "primitives" | "semantic" | "components"
 * @returns {{selector:string,label:string,groups:{name:string,tokens:{name:string,raw:string,note:string}[]}[]}[]}
 */
export function parseTokenCss(text, layerId) {
  const scopes = [];
  let scope = null;
  let group = null;
  let pending = "";
  let inComment = false;

  for (const raw of text.split("\n")) {
    const line = raw.trim();

    if (inComment) {
      if (line.includes("*/")) inComment = false;
      continue;
    }

    if (!scope) {
      if (!line) continue;
      if (line.startsWith("/*")) {
        if (!line.includes("*/")) inComment = true;
        continue;
      }
      if (line.endsWith("{")) {
        const selector = `${pending} ${line.slice(0, -1)}`.replace(/\s+/g, " ").trim();
        pending = "";
        scope = { selector, label: scopeLabel(selector, layerId), groups: [] };
        scopes.push(scope);
        group = null;
      } else {
        pending += ` ${line}`;
      }
      continue;
    }

    if (line === "}") {
      scope = null;
      continue;
    }

    const heading = line.match(/^\/\*\s*-{3,}\s*(.+)$/);
    if (heading) {
      const name = heading[1]
        .replace(/\*\/.*$/, "")
        .replace(/-{3,}.*$/, "")
        .replace(/\(.*$/, "")
        .trim();
      group = { name, tokens: [] };
      scope.groups.push(group);
      if (!line.includes("*/")) inComment = true;
      continue;
    }

    const sub = line.match(/^\/\*\s*(.+?)\s*\*\/$/);
    if (sub) {
      group = { name: sub[1].replace(/\(.*$/, "").trim(), tokens: [] };
      scope.groups.push(group);
      continue;
    }
    if (line.startsWith("/*")) {
      if (!line.includes("*/")) inComment = true;
      continue;
    }

    const decl = line.match(/^(--[\w-]+)\s*:\s*(.+?);\s*(?:\/\*\s*(.*?)\s*\*\/)?$/);
    if (decl) {
      if (!group) {
        group = { name: null, tokens: [] };
        scope.groups.push(group);
      }
      group.tokens.push({ name: decl[1], raw: decl[2], note: decl[3] || "" });
    }
  }

  // Scopes without headings (dark theme, @theme) borrow group names from
  // the scope that defines the same token.
  const groupOf = new Map();
  scopes.forEach((s) =>
    s.groups.forEach((g) => g.name && g.tokens.forEach((t) => groupOf.set(t.name, g.name)))
  );
  scopes.forEach((s) => {
    const unnamed = s.groups.filter((g) => !g.name);
    if (!unnamed.length) return;
    const regrouped = new Map();
    for (const g of unnamed) {
      for (const t of g.tokens) {
        const n = s.selector.startsWith("@theme") ? bridgeGroup(t.name) : groupOf.get(t.name) || "Other";
        if (!regrouped.has(n)) regrouped.set(n, { name: n, tokens: [] });
        regrouped.get(n).tokens.push(t);
      }
    }
    s.groups = [...s.groups.filter((g) => g.name), ...regrouped.values()];
  });

  scopes.forEach((s) => (s.groups = s.groups.filter((g) => g.tokens.length)));
  return scopes;
}
