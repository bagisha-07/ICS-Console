import React from "react";
import "./SidebarNav.css";

/** Console sidebar container. Children: SidebarNavItem / SidebarNavGroup. */
export function SidebarNav({ children, footer, label = "Main navigation" }) {
  return (
    <aside className="ds-sidebar-nav">
      <nav className="ds-sidebar-nav-list" aria-label={label}>
        {children}
      </nav>
      {footer && <div className="ds-sidebar-nav-footer">{footer}</div>}
    </aside>
  );
}
