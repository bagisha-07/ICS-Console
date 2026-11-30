import React, { useId, useState } from "react";
import { Icon } from "../../components/Icon.jsx";
import "./SidebarNavGroup.css";

/** Collapsible group of SidebarNavItems, indented with a guide line. */
export function SidebarNavGroup({ label, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);
  const listId = useId();
  return (
    <div className="ds-nav-group">
      <button
        type="button"
        className="ds-nav-group-header"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="ds-nav-group-label">{label}</span>
        <Icon name="chevronDown" className="ds-nav-group-chevron" />
      </button>
      {open && (
        <div id={listId} className="ds-nav-group-list">
          {children}
        </div>
      )}
    </div>
  );
}
