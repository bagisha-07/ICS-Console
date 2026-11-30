# ics-design-system

The ICS (Island Computing Services) design system as one package:

- **3-layer CSS tokens**: primitives → semantic → component. They use shadcn/ui variable names and support light and dark mode.
- **React components**: 14 atoms, 5 molecules, 4 components, and 11 console blocks for building console pages. Each console block has its own folder and CSS file (see the [component API](skill/references/components.md)).
- **An agent skill** for Claude Code and Cursor. It teaches the AI the token rules, the component APIs and the Figma sync workflow.

## Install

```bash
npm i ics-design-system
```

```js
import "ics-design-system/styles.css";               // all tokens + component styles
import { Button, Card, Input, ToastProvider } from "ics-design-system";
```

Dark mode: add `class="dark"` to your app root.
Tailwind v4: import the token files after `@import "tailwindcss";` to get classes like `bg-primary` and `text-muted-foreground`.

## Install the AI skill into a project

```bash
npx ics-design-system skill install              # → .claude/skills/ and .cursor/skills/
npx ics-design-system skill install --claude     # Claude Code only
npx ics-design-system skill install --cursor --dir ../my-app
```

## Copy the raw token files

```bash
npx ics-design-system tokens copy ./src/tokens   # skips existing files unless --force
```

## Exports

| Path | Contents |
|---|---|
| `ics-design-system` | React components, `Icon`, `ICON_NAMES`, `cx`, `parseTokenCss` |
| `ics-design-system/styles.css` | Everything: primitives + semantic + component tokens + component styles |
| `ics-design-system/components.css` | Component styles only (bring your own token imports) |
| `ics-design-system/tokens/{primitives,semantic,components}.css` | Individual token layers |
| `ics-design-system/skill/*` | The agent skill (SKILL.md + references) |

## Develop

The workspace `tokens/` folder is the source of truth. The build copies it into the package:

```bash
npm run build    # sync tokens → dist/index.js, dist/*.css → skill/references/tokens.md
npm pack         # also runs the build (prepack)
```

The explorer app in `../../design-system` imports this package's source directly. Run `npm run dev` there to see every token and component.
