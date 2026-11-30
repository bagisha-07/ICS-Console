import React from "react";
import { Button } from "../../components/ds.jsx";
import { Icon } from "../../components/Icon.jsx";
import "./BreadcrumbBar.css";

/** Strip under the top bar: sidebar toggle + breadcrumb (children). */
export function BreadcrumbBar({ onToggleSidebar, sidebarOpen = true, children }) {
  return (
    <div className="ds-console-crumbbar">
      {onToggleSidebar && (
        <Button
          variant="ghost"
          size="icon"
          className="ds-btn--sm"
          onClick={onToggleSidebar}
          aria-label={sidebarOpen ? "Hide sidebar" : "Show sidebar"}
          aria-expanded={sidebarOpen}
        >
          <Icon name="menu" />
        </Button>
      )}
      {children}
    </div>
  );
}
