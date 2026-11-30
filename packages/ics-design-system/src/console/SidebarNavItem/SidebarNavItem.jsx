import React from "react";
import { Icon } from "../../components/Icon.jsx";
import "./SidebarNavItem.css";

/** One sidebar link. `active` marks the current page (tinted bg, bold label, brand indicator). */
export function SidebarNavItem({ icon, label, href = "#", active = false, onClick }) {
  return (
    <a className="ds-nav-item" href={href} onClick={onClick} aria-current={active ? "page" : undefined}>
      {icon && <Icon name={icon} />}
      <span className="ds-nav-item-label">{label}</span>
    </a>
  );
}
