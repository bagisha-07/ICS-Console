import React from "react";
import { Icon } from "../../components/Icon.jsx";
import "./EmptyState.css";

/** Centered "nothing here yet" block. `icon` is an icon name or a node. */
export function EmptyState({ icon, title, description, actions, headingLevel = 2 }) {
  const Heading = `h${headingLevel}`;
  return (
    <div className="ds-empty-state">
      {icon && (
        <div className="ds-empty-state-icon" aria-hidden="true">
          {typeof icon === "string" ? <Icon name={icon} /> : icon}
        </div>
      )}
      <div className="ds-empty-state-text">
        <Heading className="ds-empty-state-title">{title}</Heading>
        {description && <p className="ds-empty-state-description">{description}</p>}
      </div>
      {actions && <div className="ds-empty-state-actions">{actions}</div>}
    </div>
  );
}
