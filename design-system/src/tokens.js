// Builds the token tree for the explorer from the live token CSS files.
// layer → scope (selector block) → group (comment heading) → token.
import primitivesCss from "@tokens/primitives.css?raw";
import semanticCss from "@tokens/semantic.css?raw";
import componentsCss from "@tokens/components.css?raw";
import { parseTokenCss as parseCss } from "ics-design-system";

export const LAYERS = [
  {
    id: "primitives",
    title: "Primitives",
    step: "Layer 1",
    file: "tokens/primitives.css",
    description: "Raw, context-free values: color scales, spacing, radius, type, shadow, motion, z-index.",
    scopes: parseCss(primitivesCss, "primitives"),
  },
  {
    id: "semantic",
    title: "Semantic",
    step: "Layer 2",
    file: "tokens/semantic.css",
    description: "Purpose-driven aliases using shadcn/ui names. Light and dark themes are defined here.",
    scopes: parseCss(semanticCss, "semantic"),
  },
  {
    id: "components",
    title: "Component",
    step: "Layer 3",
    file: "tokens/components.css",
    description: "Per-component decisions (button, input, card, dialog…) that reference semantic tokens.",
    scopes: parseCss(componentsCss, "components"),
  },
];

export const countTokens = (layer) =>
  layer.scopes.reduce((n, s) => n + s.groups.reduce((m, g) => m + g.tokens.length, 0), 0);

export const ALL_TOKEN_NAMES = new Set(
  LAYERS.flatMap((l) => l.scopes.flatMap((s) => s.groups.flatMap((g) => g.tokens.map((t) => t.name))))
);

// ---------- Resolution (computed values) ----------
// Probes live outside the app shell so they are unaffected by the theme toggle.
let probes = null;
function getProbes() {
  if (probes) return probes;
  const light = document.createElement("div");
  const dark = document.createElement("div");
  dark.className = "dark";
  for (const el of [light, dark]) {
    el.setAttribute("aria-hidden", "true");
    el.style.display = "none";
    document.body.appendChild(el);
  }
  probes = { light, dark };
  return probes;
}

const cache = { light: new Map(), dark: new Map() };
export function resolveToken(name, theme) {
  const c = cache[theme];
  if (!c.has(name)) c.set(name, getComputedStyle(getProbes()[theme]).getPropertyValue(name).trim());
  return c.get(name);
}

/** Which theme a scope's values should be resolved against (null = not resolvable in-browser). */
export function scopeTheme(layerId, scope, currentTheme) {
  if (scope.selector.startsWith("@theme")) return null;
  if (layerId === "semantic") return scope.selector.includes(".dark") ? "dark" : "light";
  return currentTheme;
}

export function componentTokens(prefixes) {
  const layer = LAYERS.find((l) => l.id === "components");
  return layer.scopes
    .flatMap((s) => s.groups.flatMap((g) => g.tokens))
    .filter((t) => prefixes.some((p) => t.name.startsWith(p)));
}
