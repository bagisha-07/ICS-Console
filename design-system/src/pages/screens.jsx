import React from "react";
import { Example } from "./Doc.jsx";
import { Badge, Icon } from "ics-design-system";
import ShippingLanesEmpty from "../screens/ShippingLanesEmpty.jsx";

const BUILT_FROM = {
  "Console blocks (own CSS file each)": [
    "ConsoleLayout", "ConsoleTopBar", "BrandLogo", "TopBarSelect", "BreadcrumbBar",
    "Breadcrumb", "SidebarNav", "SidebarNavGroup", "SidebarNavItem", "PageHeader", "EmptyState",
  ],
  "Design-system atoms & molecules": ["Button", "Icon", "Avatar", "Card (flush)", "DropdownMenu", "Toast"],
};

export function ShippingLanesEmptyPreview() {
  return (
    <>
      <Example title="Live page (1440 × 830 frame, scroll to see all)">
        <div className="screen-frame">
          <ShippingLanesEmpty />
        </div>
      </Example>
      <p className="screen-open">
        <a href="#/screen/shipping-lanes-empty" target="_blank" rel="noreferrer">
          Open full screen <Icon name="chevronRight" size={14} />
        </a>
      </p>
      <section className="example">
        <h3 className="example-title">Composed from</h3>
        {Object.entries(BUILT_FROM).map(([group, names]) => (
          <div key={group} className="built-from">
            <div className="muted">{group}</div>
            <div className="built-from-list">
              {names.map((n) => (
                <Badge key={n} variant="outline">{n}</Badge>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}

export const SCREENS = { "shipping-lanes-empty": ShippingLanesEmpty };
