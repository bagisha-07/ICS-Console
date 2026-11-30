import React from "react";
import "./ConsoleLayout.css";

/**
 * App shell matching Figma "Console Template":
 * top bar → breadcrumb bar → body (sidebar + scrolling main).
 * Every region is a slot; pass the small components in.
 */
export function ConsoleLayout({ topBar, breadcrumbBar, sidebar, sidebarOpen = true, children }) {
  return (
    <div className="ds-console">
      {topBar}
      {breadcrumbBar}
      <div className="ds-console-body">
        {sidebarOpen && sidebar}
        <main className="ds-console-main">
          <div className="ds-console-content">{children}</div>
        </main>
      </div>
    </div>
  );
}
