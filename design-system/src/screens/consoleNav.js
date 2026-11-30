// Console sidebar navigation, as in Figma ICS_1.04 "Console Template".
// Icons were matched by eye from the Figma render (the icon instances are not
// readable by name through the Safe Mode bridge).
export const CONSOLE_NAV = [
  { id: "home", label: "Console Home", icon: "house" },
  {
    group: "Simple Island Infrastructure",
    items: [
      { id: "compute", label: "Compute island", icon: "cpu" },
      { id: "models", label: "Models", icon: "database" },
    ],
  },
  { id: "shipping-lanes", label: "Shipping Lanes", icon: "ship" },
  { id: "registries", label: "Registries", icon: "package" },
  { id: "monitoring", label: "Monitoring", icon: "activity" },
  { id: "networking", label: "Networking", icon: "network" },
  { id: "audit", label: "Audit", icon: "scrollText" },
  {
    // Figma repeats this group label here (likely a placeholder for e.g. "Organization").
    group: "Simple Island Infrastructure",
    items: [
      { id: "teams", label: "Teams", icon: "handshake" },
      { id: "members", label: "Members", icon: "users" },
    ],
  },
  { id: "docs", label: "Documentation", icon: "scrollText" },
];

export const ORG_ID = "org-f47a8dde71944c32";
export const REGIONS = ["Asia Pacific (India)", "Asia Pacific (Singapore)", "Europe (Frankfurt)", "US East (N. Virginia)"];
