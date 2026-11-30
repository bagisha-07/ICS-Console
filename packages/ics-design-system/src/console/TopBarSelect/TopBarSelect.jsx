import React from "react";
import { Icon } from "../../components/Icon.jsx";
import "./TopBarSelect.css";

/**
 * Compact context picker for the console top bar (org, region…).
 * - trailing="chevron" (default): the whole control is a button. Use it as a DropdownMenu trigger.
 * - trailing="copy": read-only value with a copy button (`onCopy`).
 */
export const TopBarSelect = React.forwardRef(function TopBarSelect(
  { icon, value, trailing = "chevron", onCopy, copyLabel = "Copy", className = "", ...rest },
  ref
) {
  const lead = icon && <Icon name={icon} className="ds-topbar-select-icon" />;
  if (trailing === "copy") {
    return (
      <div ref={ref} className={`ds-topbar-select ${className}`} {...rest}>
        {lead}
        <span className="ds-topbar-select-value">{value}</span>
        <button type="button" className="ds-topbar-select-action" onClick={onCopy} aria-label={copyLabel} title={copyLabel}>
          <Icon name="copy" className="ds-topbar-select-icon" />
        </button>
      </div>
    );
  }
  return (
    <button ref={ref} type="button" className={`ds-topbar-select ds-topbar-select--button ${className}`} {...rest}>
      {lead}
      <span className="ds-topbar-select-value">{value}</span>
      <Icon name="chevronDown" className="ds-topbar-select-icon ds-topbar-select-chevron" />
    </button>
  );
});
