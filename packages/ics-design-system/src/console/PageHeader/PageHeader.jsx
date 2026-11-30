import React from "react";
import "./PageHeader.css";

/** Page title (h1) + description, with optional actions on the right. */
export function PageHeader({ title, description, actions }) {
  return (
    <header className="ds-page-header">
      <div className="ds-page-header-text">
        <h1 className="ds-page-title">{title}</h1>
        {description && <p className="ds-page-description">{description}</p>}
      </div>
      {actions && <div className="ds-page-header-actions">{actions}</div>}
    </header>
  );
}
