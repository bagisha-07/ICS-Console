import React from "react";
import { Icon } from "../../components/Icon.jsx";
import "./Breadcrumb.css";

/** items: [{ label, href?, onClick? }]. The last item is the current page. */
export function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="ds-breadcrumb">
      <ol className="ds-breadcrumb-list">
        {items.map((item, i) => {
          const current = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="ds-breadcrumb-item">
              {i > 0 && <Icon name="chevronRight" className="ds-breadcrumb-separator" />}
              {current ? (
                <span className="ds-breadcrumb-current" aria-current="page">{item.label}</span>
              ) : (
                <a className="ds-breadcrumb-link" href={item.href ?? "#"} onClick={item.onClick}>{item.label}</a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
