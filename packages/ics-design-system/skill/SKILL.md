---
name: ics-design-system
description: >-
  Builds, styles and extends UI with the ICS Design System (Island Computing
  Services console): shadcn/ui-compatible 3-layer CSS tokens (primitives →
  semantic → component), React atoms/molecules/components from the
  `ics-design-system` package, light/dark theming, and an orange brand synced
  from Figma file ICS_1.04. Use when writing or reviewing UI code in a project
  that uses ics-design-system or its tokens, creating a new page or screen
  (pages must be composed of small components, each with its own CSS file),
  recreating a Figma frame in code, choosing colors/spacing/radius, adding a
  token or component, changing the brand or theme, or syncing tokens between
  Figma and code.
---

# ICS Design System

React components plus CSS custom-property tokens, organised in three layers. Variable names match shadcn/ui exactly, so stock shadcn components also work on these tokens.

## Setup

```bash
npm i ics-design-system        # peer deps: react, react-dom >= 18
```

```js
// Once, at the app entry. One file: all tokens in order + component styles.
import "ics-design-system/styles.css";

import { Button, Card, Input, ToastProvider } from "ics-design-system";
```

You can also import the layers one at a time. The order matters:

```js
import "ics-design-system/tokens/primitives.css";
import "ics-design-system/tokens/semantic.css";
import "ics-design-system/tokens/components.css";
import "ics-design-system/components.css";   // component class styles
```

- **Tailwind v4:** import the token files after `@import "tailwindcss";`. `semantic.css` contains an `@theme inline` block, so classes like `bg-primary`, `text-muted-foreground`, `border-border`, `rounded-lg`, `bg-success` and `text-warning` work. Browsers ignore that block when Tailwind isn't used.
- **Dark mode:** put `class="dark"` or `data-theme="dark"` on `<html>` or on the app root element. If it sits on an inner container, overlays must render inside that container (see Gotchas).
- **Fonts:** the tokens expect Inter and JetBrains Mono. Load them yourself, for example from Google Fonts. System fonts are the fallback.

## The three layers: rules to follow

| Layer | File | Contains | May reference |
|---|---|---|---|
| 1 Primitives | `tokens/primitives.css` | Raw values: `--color-brand-500`, `--space-4`, `--radius-8`, `--shadow-md`, `--duration-fast`, `--z-modal` | nothing |
| 2 Semantic | `tokens/semantic.css` | Purpose: `--primary`, `--muted-foreground`, `--border`, `--success-subtle`, `--text-body`, `--elevation-floating`. Light (`:root`) and dark (`.dark`) values | primitives only |
| 3 Component | `tokens/components.css` | Per component: `--button-default-bg`, `--input-border-focus`, `--card-padding` | semantic; plus theme-independent primitives `--space-*`, `--size-*`, `--z-*`, `--border-width-*` |

1. **Never hard-code** colors, radii, shadows or font sizes in components or app code. Use a token, or add one.
2. **App and feature code uses semantic tokens.** Component styles use component tokens. Never reference a color primitive (`--color-*`) outside `semantic.css`.
3. **Themes live only in `semantic.css`.** For a dark value, override the semantic token in the `.dark, [data-theme="dark"]` block. Don't add dark rules to components.
4. **Declare component tokens on `:root, .dark, [data-theme="dark"]`** (the existing selector in `components.css`). CSS works out `var()` where a property is *declared*. Tokens declared only on `:root` would carry *light* values into dark subtrees. The same applies to any semantic token that references another semantic token (for example `--focus-ring-color`): re-declare it in the dark block.
5. **Naming:** `--{category}-{scale}` for primitives and `--{component}-{variant?}-{property}-{state?}` for component tokens (`--button-destructive-bg-hover`).
6. **Primitive radius steps are numbered** (`--radius-0/2/4/6/8/12/16/full`). `--radius-sm/md/lg/xl` belong to shadcn/Tailwind and are derived from `--radius`. Reusing those names for primitives would make the tokens refer to themselves.

## Choosing a semantic token

| Need | Token |
|---|---|
| Page and surface | `--background` / `--foreground`, `--card` / `--card-foreground`, `--popover` |
| Secondary text, placeholders | `--muted-foreground` |
| Subtle fills (chips, track, hover rows) | `--muted`, `--secondary`, `--accent` (+ `-foreground`) |
| Brand action | `--primary` / `--primary-foreground`, hover `--primary-hover` |
| Borders and inputs | `--border`, `--input`; focus `--ring`, `--focus-ring-width`, `--focus-ring-color` |
| Status, solid | `--destructive`, `--success`, `--warning`, `--info` (+ `-foreground`) |
| Status, tinted callout | background `--{status}-subtle`, text `--success-text` / `--warning-text` (contrast-safe), `--destructive` / `--info` |
| Text sizes | `--text-caption`, `--text-body`, `--text-body-lg`, `--text-heading-sm/md/lg`, `--text-display` |
| Weights / leading | `--weight-body/label/heading`, `--leading-body/heading` |
| Spacing | `--spacing-inline-xs…lg`, `--spacing-stack-xs…lg`, `--spacing-section`, or `--space-*` steps (4px base) |
| Radius | `--radius` (base, 0.5rem), `--radius-control`, `--radius-pill`, `--radius-round` |
| Elevation | `--elevation-flat/raised/floating/overlay` |
| Motion | `--motion-duration-micro/base/enter`, `--motion-easing-standard/enter/exit` |
| Overlay scrim / disabled | `--overlay`, `--disabled-opacity` |
| Charts | `--chart-1` … `--chart-5` |
| App sidebar | `--sidebar`, `--sidebar-foreground`, `--sidebar-primary`, `--sidebar-accent`, `--sidebar-border`, `--sidebar-ring` |

For every token and its value, read `references/tokens.md`. It's generated from the CSS.

## Components

Everything is exported from `ics-design-system`. Props and examples are in `references/components.md`.

- **Icons:** `<Icon name="…" size={16} />`, with 46 Lucide-style icons. The full list with Lucide equivalents and usage is in `references/icons.md`. To add an icon, add its path to `Icon.jsx` **and** an entry to `src/components/iconCatalog.js`. The build fails if they differ. Check the list before adding a new icon, because `home` and `house` already overlap.
- **Atoms:** `Button` (variants `default | secondary | destructive | outline | ghost | link`, sizes `sm | md | lg | icon`), `Input` (`invalid`), `Textarea`, `Label`, `Checkbox`, `Radio`, `Switch`, `Badge` (`default | secondary | destructive | outline | success | warning`), `Avatar`, `Separator`, `Skeleton`, `Progress`, `Tooltip`, `Icon`
- **Molecules:** `FormField`, `Alert` (`default | info | success | warning | destructive`), `Tabs`, `DropdownMenu`, `Popover`
- **Components:** `Card`, `Dialog`, `Sheet`, `ToastProvider` + `useToast()`
- **Console blocks** (Figma "Console Template"; each one has its own folder and CSS file): `ConsoleLayout`, `ConsoleTopBar`, `BrandLogo`, `TopBarSelect`, `BreadcrumbBar`, `Breadcrumb`, `SidebarNav`, `SidebarNavGroup`, `SidebarNavItem`, `PageHeader`, `EmptyState`, `SetupProgress`
- **Timeline** (stepper; each one has its own folder and CSS file): `Timeline` → `TimelineStep` → `TimelineMarker`
- **Class-only patterns** (no React wrapper, just markup with the classes): data table `.ds-table-wrap > table.ds-table`, app sidebar `.ds-sidebar` / `.ds-sidebar-item`, avatar stack `.ds-avatar-group`

Before writing new markup, compose from these. For example, a search bar is `Input` with an `Icon` plus a `Button`, and a settings screen is `Tabs`, then `Card`, then `FormField` and `Switch` rows.

## Building pages (required)

**Every new page is built from small components, and every small component has its own CSS file.** A page file contains only composition and data. If a page needs styling, a small component is missing.

1. **Break the page into regions** (shell, bars, navigation, header, content blocks, states). With a Figma frame, each auto-layout frame or component instance is a candidate. Note the Figma node ID in a comment at the top of the page file.
2. **Map each region to an existing component** from the lists above. Reuse before creating.
3. **Create a small component for each region that has no match.** Give it:
   - its own folder: `src/<area>/<Name>/<Name>.jsx` + `<Name>.css`, with the CSS imported in the JSX (`import "./<Name>.css";`).
   - one job. Content comes in through props, and layout through slots (`children` or node props such as `topBar`, `actions`, `footer`).
   - one root class `.ds-<name>`, with parts named `.ds-<name>-<part>` and states as attributes (`[aria-current]`, `[aria-expanded]`, `[data-*]`).
   - its own token group in `tokens/components.css` (`/* ---------- <Name> ---------- */`, prefix `--<name>-*`), using the `:root, .dark` selector. Its CSS reads only its own tokens, plus shared semantic tokens (focus ring, fonts, motion) and dimensional primitives.
   - an export from `src/<area>/index.js` and from `src/index.js`.
4. **Split anything that grows:** a CSS file of more than about 80 lines, or a component with more than two distinct visual regions, should become two components.
5. **Write the page in the app** (for example `src/screens/<PageName>.jsx`), with nav and config data in a sibling `.js` file. No `.css` file, no `style={}`, no `className` styling. Event handlers and state are fine.
6. **Register it in the explorer.** Add a `PAGES` entry in `registry.js` with its token prefixes, and an entry in `SCREENS` for the full-screen route `#/screen/<id>`. Then check it in light and dark mode at the design's width.

Reference implementation: `design-system/src/screens/ShippingLanesEmpty.jsx`, built from Figma `ICS_1.04 › Shipping Lane › "3 Empty (no lanes yet)"` (node `4827:34585`):

```
ConsoleLayout
├─ topBar        ConsoleTopBar → BrandLogo, TopBarSelect (copy), DropdownMenu[TopBarSelect], DropdownMenu[Avatar]
├─ breadcrumbBar BreadcrumbBar → Breadcrumb
├─ sidebar       SidebarNav → SidebarNavItem | SidebarNavGroup → SidebarNavItem   (footer slot)
└─ children      PageHeader, Card flush → EmptyState → Button ×2
```

The original atoms (`src/components/ds.jsx` + `src/styles/components.css`) predate this rule and share one file. Keep new work in the per-folder structure. If you substantially change an old atom, move it into its own folder in the same change.

## Workflows

**Add a component.** Follow step 3 of "Building pages": its own folder, its own CSS file, its own token group, and exports. Then add an explorer entry and check it in light **and** dark mode. Overlays must render inside the themed container.

**Add or change a token**
- Edit the root `tokens/` folder, which is the source of truth, never `node_modules`.
- In token files, a comment on its own line becomes a group heading in the explorer and the reference. Put notes at the end of the line instead: `--x: value; /* note */`.
- Then run `npm run build` in the package. It syncs the tokens into the package, rebuilds `dist/` and regenerates `references/tokens.md`.

**Change the brand color.** Replace the whole `--color-brand-50…950` scale in `primitives.css`. Don't change `--primary` to a raw value. Keep the light/dark mapping in `semantic.css`: light `--primary` is brand-600 and dark is brand-500. Check that white on `--primary` stays at 4.5:1 or above.

## Figma sync (Mahoraga CLI)

The brand scale mirrors Figma file **ICS_1.04** variables `tw-raw/orange/50…950`, and Figma's `shadcn colors/general/primary` points to `tw-raw/orange/500`. To read or write Figma, use the Mahoraga CLI (`npx mahoraga …`) in **Safe Mode only**: `npx mahoraga connect --safe`, with the FigIDE plugin open in Figma Desktop. Never run plain `connect`, which patches the Figma app. Never delete or modify existing Figma nodes unless the user asks.

- Read the selection: `npx mahoraga eval "(() => figma.currentPage.selection.map(n => ({id:n.id,name:n.name,type:n.type})))()"`
- Read colors and variables: `npx mahoraga var find "tw-raw/orange/*"`, `npx mahoraga export selection -o figma-selection.json`
- Long multi-line `eval` scripts can return nothing silently. Keep each eval small, one question per call.
- On large frames (hundreds of nodes), `export selection` times out. Walk one named section at a time instead (`root.findOne(n => n.name === "Sidebar")`) and print name, size, auto-layout gap/padding, fills, radius and text style per node.
- In Safe Mode, these fail for nodes inside instances: `export node <id>`, `exportAsync({format:"SVG_STRING"})`, `vectorPaths`, and many `getMainComponentAsync` calls. Identify swapped icons from a screenshot. For bitmap assets, crop from `export screenshot -s 4` of the frame. Never change the user's selection without restoring it.
- If commands print "Make sure Figma is running", the FigIDE plugin window closed. Ask the user to reopen it.

**Pushing a coded page to Figma (code → Figma).** This was proven on the Shipping Lanes screen, node `4835:46347`, which sits to the right of the original.
1. Write the page as Mahoraga markup, mirroring the component tree. Name each frame after its code component (`SidebarNavItem / Models`). Take sizes from the component tokens.
2. **Don't use `var:` in this file.** The variables are named `shadcn colors/general/<name>`, so `var:` can't find them and falls back to gray #808080. Instead, give each variable its own placeholder hex (for example `#f97317` for primary, `#fffffe` for background). After rendering, run one `eval` that maps each placeholder to its variable with `figma.variables.setBoundVariableForPaint` on every fill and stroke. Check that no unbound colors are left.
3. Add `justify="start"` to rows, and set `primaryAxisAlignItems = 'MIN'` on columns. Otherwise the content can end up centered.
4. In Safe Mode `render` ignores `align` and `name` on `<Text>`. Fix text alignment and underlines afterwards with `eval` (call `loadFontAsync` first), and find text nodes by their characters.
5. Reuse brand vectors by copying them from the original frame with `node.clone()` into a placeholder frame. Copying is fine, but never move or edit the original.
6. Before moving the new frame next to the original, check that the area is empty. Then verify with `npx mahoraga verify <id>`, and confirm the original's node count is unchanged.

## Known gaps and gotchas

- **Brand contrast:** code uses brand-600 (`#ea580c`) for `--primary`, while Figma uses brand-500 (`#f97316`). White text on brand-500 has about 2.8:1 contrast and on brand-600 about 3.6:1. Both are below AA for normal text, so prefer `--primary` for large or bold labels, and raise contrast before relying on it for body text.
- **Overlays aren't portalled.** `Dialog`, `Sheet`, `DropdownMenu` and `ToastProvider` render in place. If you portal them to `document.body`, they lose a `.dark` class that's set on an inner container.
- **Destructive vs brand:** red `--destructive` and orange `--primary` look similar. Always pair destructive actions with clear wording or an icon.
- **`@theme inline` only works with Tailwind v4.** Without Tailwind, `--radius-sm/md/lg/xl` and `--color-*` bridge tokens don't exist, so use the semantic names.
- No TypeScript types ship yet. Props are documented in `references/components.md`.

## Done checklist

- [ ] Pages contain composition and data only. Each new small component has its own folder, `.css` file and token group.
- [ ] No hard-coded colors, radii or shadows. Components use only component and semantic tokens.
- [ ] Looks right in light and dark mode. Focus rings are visible when tabbing with the keyboard.
- [ ] Any new token is in the right layer, uses the naming pattern, and its dark value is in `semantic.css`.
- [ ] Ran `npm run build` in the package after changing tokens or components.
