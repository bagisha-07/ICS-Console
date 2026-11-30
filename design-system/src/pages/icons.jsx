import React, { useMemo, useState } from "react";
import { Icon, ICON_CATALOG, ICON_CATEGORIES } from "ics-design-system";

function CopyButton({ text, label }) {
  const [done, setDone] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setDone(true);
    setTimeout(() => setDone(false), 1200);
  };
  return (
    <button type="button" className="ds-btn ds-btn--ghost ds-btn--icon ds-btn--sm" onClick={copy} aria-label={label} title={label}>
      <Icon name={done ? "check" : "copy"} />
    </button>
  );
}

export function IconsPage() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      ICON_CATALOG.filter(
        (i) =>
          !q ||
          i.name.toLowerCase().includes(q) ||
          (i.lucide || "").includes(q) ||
          i.usedIn.some((u) => u.toLowerCase().includes(q))
      ),
    [q]
  );
  const unused = ICON_CATALOG.filter((i) => i.usedIn.length === 0).length;

  return (
    <>
      <div className="icon-toolbar">
        <div className="tree-search">
          <Icon name="search" size={16} />
          <input
            className="ds-input"
            placeholder="Filter by name, Lucide name or usage… e.g. chevron, console, Alert"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter icons"
          />
        </div>
        <span className="muted">
          {filtered.length} of {ICON_CATALOG.length} icons{unused ? ` · ${unused} not used yet` : ""}
        </span>
      </div>

      <p className="example-sub">
        Source: <code>packages/ics-design-system/src/components/iconCatalog.js</code>. Usage:{" "}
        <code>{'<Icon name="ship" size={16} />'}</code>. The copy button copies that snippet.
      </p>

      {filtered.length === 0 && <div className="tree-empty">No icons match “{query}”.</div>}

      {ICON_CATEGORIES.map((cat) => {
        const items = filtered.filter((i) => i.category === cat);
        if (!items.length) return null;
        return (
          <section key={cat} className="icon-group">
            <h3 className="example-title">
              {cat} <span className="count-chip">{items.length}</span>
            </h3>
            <ul className="icon-list">
              <li className="icon-row icon-row--head" aria-hidden="true">
                <span>24px</span>
                <span>16px</span>
                <span>Name</span>
                <span>Lucide</span>
                <span>Used in</span>
                <span />
              </li>
              {items.map((i) => (
                <li key={i.name} className="icon-row">
                  <span className="icon-preview icon-preview--lg"><Icon name={i.name} size={24} /></span>
                  <span className="icon-preview"><Icon name={i.name} size={16} /></span>
                  <code className="icon-name">{i.name}</code>
                  <span className="icon-lucide">
                    {i.lucide ? (
                      <a href={`https://lucide.dev/icons/${i.lucide}`} target="_blank" rel="noreferrer">{i.lucide}</a>
                    ) : (
                      <span className="muted">custom</span>
                    )}
                  </span>
                  <span className="icon-used">
                    {i.usedIn.length ? i.usedIn.join(" · ") : <em className="muted">Not used yet</em>}
                  </span>
                  <CopyButton text={`<Icon name="${i.name}" />`} label={`Copy <Icon name="${i.name}" />`} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
