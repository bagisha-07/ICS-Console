// Icon catalog — one entry per icon in Icon.jsx, in list form.
// The build fails if this list and Icon.jsx ever disagree, so add an entry
// here whenever you add an icon.
//
//   name     — the value for <Icon name="…" />
//   lucide   — matching Lucide icon (https://lucide.dev/icons/<lucide>), or null for custom
//   category — grouping for docs
//   usedIn   — where the icon appears today (package components, explorer, pages)

export const ICON_CATEGORIES = [
  "Actions",
  "Arrows & chevrons",
  "Status & feedback",
  "Theme",
  "Objects & people",
  "Console navigation",
  "Explorer",
];

export const ICON_CATALOG = [
  // Actions
  { name: "search", lucide: "search", category: "Actions", usedIn: ["Search Bar molecule", "Explorer: nav filter, token search"] },
  { name: "plus", lucide: "plus", category: "Actions", usedIn: ["Button examples", "Shipping Lanes: Create shipping lane"] },
  { name: "check", lucide: "check", category: "Actions", usedIn: ["Badge (success) example", "Shipping Lanes: selected region in menu", "Explorer: Icons page copied state"] },
  { name: "x", lucide: "x", category: "Actions", usedIn: ["Dialog / Sheet close button", "Explorer: sidebar toggle (open), clear search"] },
  { name: "copy", lucide: "copy", category: "Actions", usedIn: ["TopBarSelect (copy variant)", "Tooltip example", "Data table: Copy invoice ID", "Explorer: Icons page copy buttons"] },
  { name: "trash", lucide: "trash", category: "Actions", usedIn: ["Dropdown: Delete account", "Data table: Delete"] },
  { name: "download", lucide: "download", category: "Actions", usedIn: ["Button: Export"] },
  { name: "more", lucide: "ellipsis", category: "Actions", usedIn: ["Dropdown trigger example", "Data table: row actions"] },
  { name: "menu", lucide: "menu", category: "Actions", usedIn: ["BreadcrumbBar: sidebar toggle", "Sidebar component demo", "Explorer: sidebar toggle (closed)"] },
  { name: "logout", lucide: "log-out", category: "Actions", usedIn: ["Dropdown: Log out", "Shipping Lanes: account menu"] },
  { name: "sliders", lucide: "sliders-vertical", category: "Actions", usedIn: ["Dropdown: Settings", "Sidebar component demo", "Shipping Lanes: account menu"] },

  // Arrows & chevrons
  { name: "chevronRight", lucide: "chevron-right", category: "Arrows & chevrons", usedIn: ["Breadcrumb separator", "Explorer: tree caret, breadcrumbs, layer arrows"] },
  { name: "chevronDown", lucide: "chevron-down", category: "Arrows & chevrons", usedIn: ["SidebarNavGroup", "TopBarSelect", "Dropdown trigger example", "Explorer: tree caret"] },
  { name: "arrowUp", lucide: "arrow-up", category: "Arrows & chevrons", usedIn: ["Card: revenue stat badge"] },
  { name: "chevronUp", lucide: "chevron-up", category: "Arrows & chevrons", usedIn: ["SetupProgress: collapse button"] },

  // Status & feedback
  { name: "loader", lucide: "loader", category: "Status & feedback", usedIn: ["TimelineMarker: in-progress step (spins)"] },
  { name: "info", lucide: "info", category: "Status & feedback", usedIn: ["Alert (default, info)", "Toast (info)"] },
  { name: "alert", lucide: "circle-alert", category: "Status & feedback", usedIn: ["Alert (destructive)", "Toast (destructive)"] },
  { name: "checkCircle", lucide: "circle-check", category: "Status & feedback", usedIn: ["Alert (success)", "Toast (success)"] },
  { name: "triangle", lucide: "triangle-alert", category: "Status & feedback", usedIn: ["Alert (warning)", "Toast (warning)"] },
  { name: "bell", lucide: "bell", category: "Status & feedback", usedIn: [] },

  // Theme
  { name: "sun", lucide: "sun", category: "Theme", usedIn: ["Explorer: theme toggle (in dark mode)"] },
  { name: "moon", lucide: "moon", category: "Theme", usedIn: ["Explorer: theme toggle (in light mode)"] },

  // Objects & people
  { name: "user", lucide: "user", category: "Objects & people", usedIn: ["Avatar fallback", "Dropdown: Profile", "Shipping Lanes: account menu"] },
  { name: "users", lucide: "users", category: "Objects & people", usedIn: ["Sidebar component demo: Team", "Console nav: Members"] },
  { name: "mail", lucide: "mail", category: "Objects & people", usedIn: ["Button: Login with email"] },
  { name: "inbox", lucide: "inbox", category: "Objects & people", usedIn: ["Sidebar component demo: Inbox"] },
  { name: "folder", lucide: "folder", category: "Objects & people", usedIn: ["Sidebar component demo: Projects"] },
  { name: "card", lucide: "credit-card", category: "Objects & people", usedIn: ["Dropdown: Billing"] },
  { name: "home", lucide: "house", category: "Objects & people", usedIn: ["Sidebar component demo: Home"] },
  { name: "bookOpen", lucide: "book-open", category: "Objects & people", usedIn: ["Shipping Lanes: Learn how lanes work", "Explorer: Foundations section"] },
  { name: "building", lucide: "building-2", category: "Objects & people", usedIn: ["Shipping Lanes: organization select"] },
  { name: "globe", lucide: "globe", category: "Objects & people", usedIn: ["Shipping Lanes: region select and menu"] },
  { name: "copyright", lucide: "copyright", category: "Objects & people", usedIn: ["Shipping Lanes: sidebar footer"] },

  // Console navigation (Figma ICS_1.04 sidebar)
  { name: "house", lucide: "house", category: "Console navigation", usedIn: ["Console nav: Console Home"] },
  { name: "ship", lucide: "ship", category: "Console navigation", usedIn: ["Console nav: Shipping Lanes", "Shipping Lanes: empty state"] },
  { name: "cpu", lucide: "cpu", category: "Console navigation", usedIn: ["Console nav: Compute island"] },
  { name: "database", lucide: "database", category: "Console navigation", usedIn: ["Console nav: Models"] },
  { name: "package", lucide: "package", category: "Console navigation", usedIn: ["Console nav: Registries"] },
  { name: "activity", lucide: "activity", category: "Console navigation", usedIn: ["Console nav: Monitoring"] },
  { name: "network", lucide: "network", category: "Console navigation", usedIn: ["Console nav: Networking"] },
  { name: "scrollText", lucide: "scroll-text", category: "Console navigation", usedIn: ["Console nav: Audit, Documentation"] },
  { name: "handshake", lucide: "handshake", category: "Console navigation", usedIn: ["Console nav: Teams"] },

  // Explorer
  { name: "layers", lucide: "layers", category: "Explorer", usedIn: ["Explorer: brand mark, Pages section", "Sidebar component demo: brand"] },
  { name: "palette", lucide: "palette", category: "Explorer", usedIn: ["Explorer: Design tokens section"] },
  { name: "atom", lucide: "atom", category: "Explorer", usedIn: ["Explorer: Atoms section"] },
  { name: "molecule", lucide: null, category: "Explorer", usedIn: ["Explorer: Molecules section"] },
  { name: "grid", lucide: "layout-grid", category: "Explorer", usedIn: ["Explorer: Components section"] },
];
