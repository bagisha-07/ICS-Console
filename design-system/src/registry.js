import * as A from "./pages/atoms.jsx";
import * as M from "./pages/molecules.jsx";
import * as O from "./pages/organisms.jsx";
import * as S from "./pages/screens.jsx";
import { IconsPage } from "./pages/icons.jsx";
import * as T from "./pages/timeline.jsx";

export const FOUNDATIONS = [
  {
    id: "foundations/icons",
    kind: "foundation",
    kindLabel: "Foundation",
    label: "Icons",
    Page: IconsPage,
    tokens: [],
    description:
      "Every icon in the design system, as a list: preview, name, matching Lucide icon and where it is used.",
  },
];

const atom = (slug, label, Page, tokens, description) => ({ id: `atoms/${slug}`, kind: "atom", kindLabel: "Atom", label, Page, tokens, description });
const molecule = (slug, label, Page, tokens, description) => ({ id: `molecules/${slug}`, kind: "molecule", kindLabel: "Molecule", label, Page, tokens, description });
const organism = (slug, label, Page, tokens, description) => ({ id: `components/${slug}`, kind: "organism", kindLabel: "Component", label, Page, tokens, description });

export const ATOMS = [
  atom("typography", "Typography", A.TypographyPage, [], "Type roles from the semantic layer: display, headings, body, caption and mono."),
  atom("button", "Button", A.ButtonPage, ["--button-"], "Triggers an action. Six variants, three sizes and an icon-only size."),
  atom("input", "Input", A.InputPage, ["--input-"], "Single-line text entry with focus, invalid and disabled states."),
  atom("textarea", "Textarea", A.TextareaPage, ["--input-", "--textarea-"], "Multi-line text entry. Shares the input tokens."),
  atom("label", "Label", A.LabelPage, ["--label-"], "Accessible caption for a form control."),
  atom("checkbox", "Checkbox", A.CheckboxPage, ["--checkbox-"], "Binary choice that can be toggled on or off."),
  atom("radio", "Radio", A.RadioPage, ["--radio-"], "Single choice from a mutually exclusive set."),
  atom("switch", "Switch", A.SwitchPage, ["--switch-"], "Instant on/off toggle for settings."),
  atom("badge", "Badge", A.BadgePage, ["--badge-"], "Compact status or metadata label."),
  atom("avatar", "Avatar", A.AvatarPage, ["--avatar-"], "User image with an initials fallback."),
  atom("separator", "Separator", A.SeparatorPage, ["--separator-"], "Visually divides content, horizontally or vertically."),
  atom("skeleton", "Skeleton", A.SkeletonPage, ["--skeleton-"], "Loading placeholder that mirrors the final layout."),
  atom("progress", "Progress", A.ProgressPage, ["--progress-"], "Shows completion of a task."),
  atom("tooltip", "Tooltip", A.TooltipPage, ["--tooltip-"], "Short hint shown on hover or keyboard focus."),
  atom("timeline-marker", "Timeline Marker", T.TimelineMarkerPage, ["--timeline-marker-"], "Step circle in four statuses: complete, in progress (spins), current, upcoming."),
];

export const MOLECULES = [
  molecule("form-field", "Form Field", M.FormFieldPage, ["--label-", "--input-"], "Label + control + helper or error text, with live validation."),
  molecule("search-bar", "Search Bar", M.SearchBarPage, ["--input-", "--button-"], "Input paired with an icon and an action button."),
  molecule("choice-group", "Choice Group", M.ChoiceGroupPage, ["--checkbox-", "--radio-", "--switch-"], "Grouped checkboxes, radios and switch rows."),
  molecule("alert", "Alert", M.AlertPage, ["--alert-"], "Inline callout with icon, title and description. Five intents."),
  molecule("tabs", "Tabs", M.TabsPage, ["--tabs-"], "Switch between related panels of content."),
  molecule("dropdown-menu", "Dropdown & Popover", M.DropdownPage, ["--popover-", "--menu-"], "Floating menu with shortcuts, separators and destructive items, plus a popover panel."),
  molecule("toast", "Toast", M.ToastPage, ["--toast-"], "Transient notification stacked in the corner."),
  molecule("timeline", "Timeline", T.TimelinePage, ["--timeline-"], "Horizontal stepper: markers joined by connectors, with a title and optional detail per step."),
  molecule("user-chip", "User Row & Avatar Group", M.UserChipPage, ["--avatar-"], "Avatar combined with text, badges and overlapping groups."),
];

export const ORGANISMS = [
  organism("card", "Card", O.CardPage, ["--card-"], "Container with header, content and footer: form, stat and list cards."),
  organism("dialog", "Dialog", O.DialogPage, ["--dialog-"], "Modal window for focused tasks and confirmations. Esc or overlay click closes it."),
  organism("sheet", "Sheet", O.SheetPage, ["--sheet-", "--dialog-"], "Panel that slides in from the edge of the screen."),
  organism("data-table", "Data Table", O.TablePage, ["--table-"], "Tabular data with row selection, status badges and row actions."),
  organism("sidebar", "Sidebar", O.SidebarPage, ["--sidebar-"], "Collapsible app navigation with groups, badges and a user footer."),
  organism("sign-in", "Sign-in Form", O.SignInPage, ["--card-", "--input-", "--button-"], "Authentication card composed from fields, checkbox and buttons."),
  organism("setup-progress", "Setup Progress", T.SetupProgressPage, ["--setup-progress-", "--timeline-"], "Collapsible “finish setting up” card with a Timeline. From Figma ICS_1.04 › Shipping Lane › “Setup”."),
  organism("settings", "Settings Page", O.SettingsPage, ["--tabs-", "--card-", "--switch-"], "Tabs + cards + form rows composed into a settings screen."),
];

export const PAGES = [
  {
    id: "pages/shipping-lanes-empty",
    kind: "page",
    kindLabel: "Page",
    label: "Shipping Lanes · Empty",
    Page: S.ShippingLanesEmptyPreview,
    tokens: ["--console-", "--brand-logo-", "--topbar-select-", "--breadcrumb-", "--nav-", "--page-", "--empty-state-"],
    description:
      "Recreated from Figma ICS_1.04 › Shipping Lane › “3 Empty (no lanes yet)”. The page file only composes small components; each component owns its CSS file and tokens.",
  },
];

export const SCREENS = S.SCREENS;

export const UI_ITEMS = [...FOUNDATIONS, ...ATOMS, ...MOLECULES, ...ORGANISMS, ...PAGES];
