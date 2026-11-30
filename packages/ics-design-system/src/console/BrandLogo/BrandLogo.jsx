import React from "react";
import "./BrandLogo.css";

/** Logo mark + wordmark. `src` is the mark image; `name` is the wordmark text. */
export function BrandLogo({ src, name, href = "#", onClick }) {
  return (
    <a className="ds-brand-logo" href={href} onClick={onClick} aria-label={name}>
      {src && <img className="ds-brand-logo-mark" src={src} alt="" />}
      <span className="ds-brand-logo-name">{name}</span>
    </a>
  );
}
