// ICS Design System — public entry point.
// Styles are imported separately:  import "ics-design-system/styles.css";

export {
  cx,
  // Atoms
  Button,
  Input,
  Textarea,
  Label,
  Checkbox,
  Radio,
  Switch,
  Badge,
  Avatar,
  Separator,
  Skeleton,
  Progress,
  Tooltip,
  // Molecules
  FormField,
  Alert,
  Tabs,
  DropdownMenu,
  Popover,
  // Components
  Card,
  Dialog,
  Sheet,
  ToastProvider,
  useToast,
} from "./components/ds.jsx";

export { Icon, ICON_NAMES } from "./components/Icon.jsx";
export { ICON_CATALOG, ICON_CATEGORIES } from "./components/iconCatalog.js";

// Console building blocks — one folder per component, each with its own CSS file.
export * from "./console/index.js";

// Timeline (stepper) — Timeline → TimelineStep → TimelineMarker.
export * from "./timeline/index.js";

// Tooling: parse a token CSS file into a scope → group → token tree.
export { parseTokenCss } from "./tokens/parse.js";
