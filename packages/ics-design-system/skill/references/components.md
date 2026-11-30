# Component API

All components are exported from `ics-design-system`. Styling comes from `ics-design-system/styles.css` (or `components.css` plus the token files). Unknown props are passed through to the underlying element, except where a component lists them.

## Contents
- Atoms: Button · Input · Textarea · Label · Checkbox · Radio · Switch · Badge · Avatar · Separator · Skeleton · Progress · Tooltip · Icon
- Molecules: FormField · Alert · Tabs · DropdownMenu · Popover
- Components: Card · Dialog · Sheet · ToastProvider / useToast
- Console blocks: ConsoleLayout · ConsoleTopBar · BrandLogo · TopBarSelect · BreadcrumbBar · Breadcrumb · SidebarNav · SidebarNavGroup · SidebarNavItem · PageHeader · EmptyState
- Class-only patterns: Data table · App sidebar · Avatar group
- Helper: cx · parseTokenCss

---

## Atoms

### Button
| Prop | Type | Default |
|---|---|---|
| `variant` | `"default" \| "secondary" \| "destructive" \| "outline" \| "ghost" \| "link"` | `"default"` |
| `size` | `"sm" \| "md" \| "lg" \| "icon"` | `"md"` |
| `...button props` | `onClick`, `disabled`, `type` (defaults to `"button"`), … | |

Icons go inside as children and are sized by `--button-icon-size`. Icon-only buttons need `aria-label`.
```jsx
<Button><Icon name="plus" /> Create shipping lane</Button>
<Button variant="outline" size="icon" aria-label="More"><Icon name="more" /></Button>
```
Tokens: `--button-*`

### Input
`<input>` with ref forwarding. `invalid` sets `aria-invalid` and uses the destructive border.
```jsx
<Input placeholder="you@example.com" invalid={!!error} />
```
Tokens: `--input-*`

### Textarea
Same visuals as Input, with a minimum height of `--textarea-min-height`. Vertically resizable.

### Label
`<label>`. Pass `htmlFor`.

### Checkbox / Radio
| Prop | Notes |
|---|---|
| `id` | Links the label |
| `label` | Optional text rendered beside it |
| `checked`, `defaultChecked`, `onChange`, `disabled`, `name` | Native input props |
```jsx
<Checkbox id="terms" label="Accept terms" />
<Radio id="p1" name="plan" label="Pro" defaultChecked />
```
Tokens: `--checkbox-*`, `--radio-*`

### Switch
Controlled with `checked` + `onCheckedChange(next)`, or uncontrolled with `defaultChecked`. Also takes `label`, `disabled` and `id`. Renders `role="switch"` with `aria-checked`.
```jsx
<Switch checked={on} onCheckedChange={setOn} label="Notifications" />
```
Tokens: `--switch-*`

### Badge
`variant`: `"default" | "secondary" | "destructive" | "outline" | "success" | "warning"`
```jsx
<Badge variant="success"><Icon name="check" /> Paid</Badge>
```
Tokens: `--badge-*`

### Avatar
| Prop | Notes |
|---|---|
| `name` | Initials come from the first two words. Without it, a user icon shows |
| `initials` | Overrides the derived initials, for example `"CN"` |
| `size` | `"sm" \| "md" \| "lg"` (default `md`) |
| `tone` | Any CSS color, usually `var(--chart-N)`. Tints the fallback |

### Separator
`vertical` (boolean). Horizontal by default.

### Skeleton
A pulsing placeholder block. Set the size with `style` or `className`.

### Progress
`value` from 0 to 100.

### Tooltip
`content` (node) and `side` (`"top" | "bottom"`). Shows on hover and on keyboard focus of the child.
```jsx
<Tooltip content="Copy"><Button size="icon" variant="ghost" aria-label="Copy"><Icon name="copy" /></Button></Tooltip>
```

### Icon
`name`, `size` (px, default 16) and `className`. Lucide-style strokes in `currentColor`. `ICON_NAMES` lists every available name: search, plus, check, x, chevronRight, chevronDown, info, alert, checkCircle, triangle, sun, moon, sliders, home, inbox, users, user, folder, copy, mail, trash, more, layers, atom, molecule, grid, bell, menu, logout, card, palette, arrowUp, download.

---

## Molecules

### FormField
Label + control + hint or error. `error` replaces `hint` and renders in the destructive color.
```jsx
<FormField id="email" label="Email" hint="We'll never share it." error={error}>
  <Input id="email" invalid={!!error} />
</FormField>
```

### Alert
`variant`: `"default" | "info" | "success" | "warning" | "destructive"`, plus `title`. Children become the description. The icon is chosen automatically. Renders `role="alert"`.
```jsx
<Alert variant="warning" title="Storage almost full">You've used 92% of 10 GB.</Alert>
```
Tokens: `--alert-*`

### Tabs
`tabs: [{ value, label, content }]`. Controlled with `value` + `onValueChange`, or uncontrolled with `defaultValue`.
```jsx
<Tabs tabs={[{ value: "general", label: "General", content: <GeneralForm /> }]} />
```
Tokens: `--tabs-*`

### DropdownMenu
| Prop | Notes |
|---|---|
| `trigger` | Element. Gets `onClick` and `aria-expanded` |
| `label` | Optional heading inside the menu |
| `items` | Array of `{ label, icon?, shortcut?, destructive?, onSelect? }` or the string `"separator"` |
| `align` | `"start" \| "end"` |

Closes on outside click, on Escape, and after a selection.
```jsx
<DropdownMenu
  trigger={<Button variant="ghost" size="icon" aria-label="Row actions"><Icon name="more" /></Button>}
  align="end"
  items={[{ label: "Copy ID", icon: "copy" }, "separator", { label: "Delete", icon: "trash", destructive: true, onSelect: del }]}
/>
```
Tokens: `--popover-*`, `--menu-*`

### Popover
`trigger` plus any children, shown in an 18rem panel. Same dismiss behavior as DropdownMenu.

---

## Components

### Card
`title`, `description`, `action` (top-right node), `footer` and `children` (content). Every slot is optional. `flush` removes the card's own padding, for content that brings its own, such as `EmptyState` or a table.
```jsx
<Card title="Create project" description="Deploy in one click."
      footer={<><Button variant="outline">Cancel</Button><Button>Deploy</Button></>}>
  <FormField id="name" label="Name"><Input id="name" /></FormField>
</Card>
```
Tokens: `--card-*`

### Dialog
`open`, `onClose`, `title`, `description`, `footer` and `children`. Closes on Escape, overlay click and the X button. Renders `role="dialog"` with `aria-modal`.
```jsx
<Dialog open={open} onClose={() => setOpen(false)} title="Are you sure?"
        description="This cannot be undone."
        footer={<><Button variant="outline" onClick={close}>Cancel</Button><Button variant="destructive">Delete</Button></>} />
```
Tokens: `--dialog-*`

### Sheet
Same props as Dialog. Slides in from the right, with width `--sheet-width`.

### ToastProvider / useToast
Wrap the app (inside the themed element) in `<ToastProvider>`. Then:
```jsx
const toast = useToast();
toast({ title: "Saved", description: "All changes stored.", variant: "success", action: "Undo" });
```
`variant`: `success | warning | destructive | info` (optional). A toast closes itself after 4 seconds, and at most 3 show at once.
Tokens: `--toast-*`

---

## Console blocks

Each lives in `src/console/<Name>/` with its own `<Name>.css`. Together they rebuild the Figma "Console Template".

### ConsoleLayout
Slots: `topBar`, `breadcrumbBar`, `sidebar`, `children` (main content, stacked with `--console-content-gap`), plus `sidebarOpen` (boolean). Fills its parent's height. The main area scrolls.

### ConsoleTopBar
`logo` (node) on the left, `children` (actions) on the right. Tokens: `--console-topbar-*`

### BrandLogo
`src` (mark image), `name` (wordmark), `href`, `onClick`.

### TopBarSelect
Compact context picker. `icon`, `value`, `trailing` (`"chevron"` default, or `"copy"`), `onCopy`, `copyLabel`. The chevron version is a button that forwards its ref and props, so use it as a `DropdownMenu` trigger:
```jsx
<DropdownMenu align="end" trigger={<TopBarSelect icon="globe" value={region} />} items={…} />
<TopBarSelect icon="building" value={orgId} trailing="copy" onCopy={copy} />
```
Tokens: `--topbar-select-*`

### BreadcrumbBar
`onToggleSidebar` (shows the menu toggle button when given), `sidebarOpen`, `children` (usually `Breadcrumb`).

### Breadcrumb
`items: [{ label, href?, onClick? }]`. The last item is the current page (`aria-current="page"`). Tokens: `--breadcrumb-*`

### SidebarNav
`children` (items and groups), `footer` (node), `label` (the nav's aria-label). Width is `--console-sidebar-width`.

### SidebarNavItem
`icon` (icon name), `label`, `href`, `active`, `onClick`. When `active`, it gets a tinted background, a bold label and a brand-colored indicator bar on the right. Tokens: `--nav-item-*`

### SidebarNavGroup
`label`, `defaultOpen` (default true), `children` (SidebarNavItems). Collapsible, with an indented guide line. Tokens: `--nav-group-*`

### PageHeader
`title` (renders `h1`), `description` (node; links inside are underlined), `actions` (right-aligned). Tokens: `--page-*`

### EmptyState
`icon` (name or node), `title`, `description`, `actions`, `headingLevel` (default 2). Usually placed in `<Card flush>`. Tokens: `--empty-state-*`

### SetupProgress
Collapsible "finish setting up" card: `title`, `summary`, `steps` (as for `Timeline`), `defaultOpen` (default true) and `label`. The chevron button sets `aria-expanded` and hides or shows the timeline. From Figma `ICS_1.04 › Shipping Lane › "Setup"` (node `4837:46621`). Tokens: `--setup-progress-*`
```jsx
<SetupProgress title="Finish setting up this lane" summary="2 of 5 done. Deploy a version turns on after the last step." steps={steps} />
```

---

## Timeline

Each lives in `src/timeline/<Name>/` with its own `.css`. The tree is `Timeline → TimelineStep → TimelineMarker`.

### Timeline
`steps: [{ id?, title, detail?, status }]` and `label` (the list's aria-label). Renders an `<ol>` of equal-width steps joined by connector lines. The first and last outer connectors are hidden so the markers stay centered.

### TimelineStep
`index`, `title`, `detail`, `status`, `isFirst`, `isLast`. Gets `aria-current="step"` when `status="current"`. An upcoming step's title is muted. Tokens: `--timeline-step-*`, `--timeline-connector-*`, `--timeline-title-*`, `--timeline-detail-*`

### TimelineMarker
`status` (`"complete" | "in-progress" | "current" | "upcoming"`, all listed in `TIMELINE_STATUSES`) and `index`:
- **complete:** green circle with a check.
- **in-progress:** outlined circle with a spinning loader. The spin stops when the user prefers reduced motion.
- **current:** primary-colored circle showing the number.
- **upcoming:** outlined circle with a muted number.

Each marker carries a visually hidden status label for screen readers. Tokens: `--timeline-marker-*`

---

## Class-only patterns

### Data table
```html
<div class="ds-table-wrap">
  <table class="ds-table">
    <caption>Recent invoices</caption>
    <thead><tr><th>Invoice</th><th class="num">Amount</th></tr></thead>
    <tbody><tr data-selected="true"><td>INV001</td><td class="num">$250.00</td></tr></tbody>
  </table>
</div>
```
`data-selected="true"` highlights a row. `.num` right-aligns with tabular numbers. Tokens: `--table-*`

### App sidebar
```html
<nav class="ds-sidebar" data-collapsed="false">
  <div class="ds-sidebar-section">
    <div class="ds-sidebar-group-label">Platform</div>
    <button class="ds-sidebar-item" aria-current="page"><Icon/> <span class="ds-sidebar-text">Inbox</span></button>
  </div>
</nav>
```
`data-collapsed="true"` shrinks the sidebar to `--sidebar-width-collapsed` and hides labels. Tokens: `--sidebar-*`

### Avatar group
`<div class="ds-avatar-group">` around several `<Avatar>`s overlaps them with a ring in the background color.

---

## Helpers
- `cx(...classes)`: joins the truthy class names.
- `parseTokenCss(cssText, layerId)`: parses a token file into `scope → group → token` (used by the explorer and the build).
