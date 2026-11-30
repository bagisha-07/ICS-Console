import React from "react";
import "./ConsoleTopBar.css";

/** Top bar: brand on the left, actions (selects, account) on the right. */
export function ConsoleTopBar({ logo, children }) {
  return (
    <header className="ds-console-topbar">
      {logo}
      <div className="ds-console-topbar-actions">{children}</div>
    </header>
  );
}
