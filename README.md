# ICS Console: design system

Design system and UI for the Island Computing Services (ICS) console. It's built from the Figma file **ICS_1.04** and synced with the Mahoraga CLI.

| Folder | What it is |
|---|---|
| [`tokens/`](tokens) | **Source of truth.** Three layers of CSS tokens: `primitives.css` → `semantic.css` (shadcn/ui names, light/dark) → `components.css` |
| [`packages/ics-design-system/`](packages/ics-design-system) | npm package with the React components, console building blocks, icon catalog, and an AI agent skill (Claude Code / Cursor) |
| [`design-system/`](design-system) | Vite + React explorer: token tree, icons, atoms, molecules, components and pages (Shipping Lanes) |
| [`.cursor/`](.cursor) | Cursor project rules and commands |

## Run the explorer

```bash
cd design-system
npm install
npm run dev -- --port 5288    # http://localhost:5288
```

## Build the package

```bash
cd packages/ics-design-system
npm install
npm run build                  # syncs ../../tokens, builds dist/, regenerates skill references
npx ics-design-system skill install   # install the AI skill into a project
```
