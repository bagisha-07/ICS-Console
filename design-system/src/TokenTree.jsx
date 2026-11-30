import React, { useMemo, useState } from "react";
import { ALL_TOKEN_NAMES, countTokens, resolveToken, scopeTheme } from "./tokens.js";
import { Icon } from "ics-design-system";

// ---------- Value preview ----------
function isColor(v) {
  if (!v || /^[-\d.]/.test(v) || /^(none|inherit|initial|unset)$/.test(v)) return false;
  return CSS.supports("color", v);
}

function previewKind(name, v) {
  if (!v) return null;
  if (isColor(v)) return "color";
  if (/shadow|elevation/.test(name)) return "shadow";
  if (/radius/.test(name)) return "radius";
  if (/font-family|^--font-(sans|mono)$/.test(name)) return "family";
  if (/weight/.test(name)) return "weight";
  if (/font-size|^--text-/.test(name)) return "fontsize";
  if (/(space|size|spacing|padding|gap|height|width|min-height)/.test(name) && /(rem|px|em)/.test(v))
    return "length";
  return null;
}

export function Preview({ name, value }) {
  const kind = previewKind(name, value);
  if (!kind) return <span className="pv pv--none" />;
  switch (kind) {
    case "color":
      return (
        <span
          className="pv pv--color"
          style={{
            background: `linear-gradient(${value}, ${value}), repeating-conic-gradient(#d4d4d8 0 25%, #fff 0 50%) 0 0 / 8px 8px`,
          }}
        />
      );
    case "shadow":
      return <span className="pv pv--shadow" style={{ boxShadow: value }} />;
    case "radius":
      return <span className="pv pv--radius" style={{ borderTopLeftRadius: value }} />;
    case "family":
      return <span className="pv pv--text" style={{ fontFamily: value }}>Ag</span>;
    case "weight":
      return <span className="pv pv--text" style={{ fontWeight: value }}>Aa</span>;
    case "fontsize":
      return <span className="pv pv--text" style={{ fontSize: `min(${value}, 22px)` }}>Aa</span>;
    case "length":
      return (
        <span className="pv pv--length">
          <span style={{ width: `min(calc(${value} * 0.5), 26px)` }} />
        </span>
      );
    default:
      return null;
  }
}

// Render "var(--x)" references as clickable chips.
export function RawValue({ raw, onRef }) {
  const parts = raw.split(/(var\(--[\w-]+\))/g);
  return (
    <span className="raw">
      {parts.map((p, i) => {
        const m = p.match(/^var\((--[\w-]+)\)$/);
        if (!m) return <span key={i}>{p}</span>;
        const known = ALL_TOKEN_NAMES.has(m[1]);
        return (
          <span key={i}>
            var(
            <button
              type="button"
              className={`ref ${known ? "" : "ref--unknown"}`}
              onClick={() => onRef?.(m[1])}
              title={known ? `Show ${m[1]} and its usages` : "Not defined in the token files"}
            >
              {m[1]}
            </button>
            )
          </span>
        );
      })}
    </span>
  );
}

export function TokenRow({ token, theme, onRef, onCopy, indent = 0 }) {
  const value = theme ? resolveToken(token.name, theme) : "";
  return (
    <div className="token-row" style={{ "--indent": indent }}>
      <Preview name={token.name} value={value} />
      <button type="button" className="token-name" onClick={() => onCopy?.(token.name)} title="Copy name">
        {token.name}
      </button>
      <span className="token-raw">
        <RawValue raw={token.raw} onRef={onRef} />
        {token.note && <span className="token-note">/* {token.note} */</span>}
      </span>
      <span className="token-resolved" title={value}>
        {theme ? value || "—" : <em>Tailwind build only</em>}
      </span>
    </div>
  );
}

// ---------- Tree ----------
function matches(token, q, exact) {
  if (!q) return true;
  if (exact) return token.name === q || token.raw.includes(`var(${q})`);
  return token.name.toLowerCase().includes(q) || token.raw.toLowerCase().includes(q);
}

function TreeNode({ id, label, meta, count, level, open, onToggle, children }) {
  return (
    <div className="tree-node">
      <button
        type="button"
        className={`tree-head tree-head--l${level}`}
        style={{ "--indent": level }}
        onClick={() => onToggle(id)}
        aria-expanded={open}
      >
        <Icon name={open ? "chevronDown" : "chevronRight"} size={14} />
        <span className="tree-label">{label}</span>
        {meta && <span className="tree-meta">{meta}</span>}
        <span className="tree-count">{count}</span>
      </button>
      {open && <div className="tree-children">{children}</div>}
    </div>
  );
}

export default function TokenTree({ layers, theme, search, setSearch, onRef, onCopy }) {
  const [closed, setClosed] = useState(() => new Set());
  const q = search.trim();
  const exact = ALL_TOKEN_NAMES.has(q);
  const ql = exact ? q : q.toLowerCase();

  const filtered = useMemo(
    () =>
      layers
        .map((layer) => ({
          ...layer,
          scopes: layer.scopes
            .map((s) => ({
              ...s,
              groups: s.groups
                .map((g) => ({ ...g, tokens: g.tokens.filter((t) => matches(t, ql, exact)) }))
                .filter((g) => g.tokens.length),
            }))
            .filter((s) => s.groups.length),
        }))
        .filter((l) => l.scopes.length),
    [layers, ql, exact]
  );

  const allIds = useMemo(() => {
    const ids = [];
    layers.forEach((l) => {
      ids.push(l.id);
      l.scopes.forEach((s, si) => {
        ids.push(`${l.id}/${si}`);
        s.groups.forEach((g) => ids.push(`${l.id}/${si}/${g.name}`));
      });
    });
    return ids;
  }, [layers]);

  const isOpen = (id) => (q ? true : !closed.has(id));
  const toggle = (id) =>
    setClosed((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const total = filtered.reduce((n, l) => n + countTokens(l), 0);

  return (
    <div className="token-tree">
      <div className="tree-toolbar">
        <div className="tree-search">
          <Icon name="search" size={16} />
          <input
            className="ds-input"
            placeholder="Search tokens by name or value…  e.g. brand, --primary, radius"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button type="button" className="ds-btn ds-btn--ghost ds-btn--icon ds-btn--sm" onClick={() => setSearch("")} aria-label="Clear search">
              <Icon name="x" size={14} />
            </button>
          )}
        </div>
        <div className="tree-actions">
          <span className="tree-total">{total} tokens</span>
          <button type="button" className="ds-btn ds-btn--outline ds-btn--sm" onClick={() => setClosed(new Set())}>
            Expand all
          </button>
          <button type="button" className="ds-btn ds-btn--outline ds-btn--sm" onClick={() => setClosed(new Set(allIds.filter((i) => i.split("/").length > 1)))}>
            Collapse groups
          </button>
        </div>
      </div>

      {exact && (
        <div className="tree-hint">
          Showing the definition of <code>{q}</code> and every token that references it.
        </div>
      )}

      <div className="tree-columns" aria-hidden="true">
        <span />
        <span>Token</span>
        <span>Declared value</span>
        <span>Resolved value</span>
      </div>

      {filtered.length === 0 && <div className="tree-empty">No tokens match “{search}”.</div>}

      {filtered.map((layer) => {
        const multiScope = layer.scopes.length > 1;
        return (
          <TreeNode
            key={layer.id}
            id={layer.id}
            label={`${layer.step} · ${layer.title}`}
            meta={layer.file}
            count={countTokens(layer)}
            level={0}
            open={isOpen(layer.id)}
            onToggle={toggle}
          >
            {layer.scopes.map((scope) => {
              const si = layers.find((l) => l.id === layer.id).scopes.findIndex((s) => s.selector === scope.selector);
              const sid = `${layer.id}/${si}`;
              const t = scopeTheme(layer.id, scope, theme);
              const groups = scope.groups.map((g) => (
                <TreeNode
                  key={g.name}
                  id={`${sid}/${g.name}`}
                  label={g.name}
                  count={g.tokens.length}
                  level={multiScope ? 2 : 1}
                  open={isOpen(`${sid}/${g.name}`)}
                  onToggle={toggle}
                >
                  {g.tokens.map((tok) => (
                    <TokenRow
                      key={tok.name}
                      token={tok}
                      theme={t}
                      onRef={onRef}
                      onCopy={onCopy}
                      indent={multiScope ? 3 : 2}
                    />
                  ))}
                </TreeNode>
              ));
              if (!multiScope) return <React.Fragment key={sid}>{groups}</React.Fragment>;
              return (
                <TreeNode
                  key={sid}
                  id={sid}
                  label={scope.label}
                  meta={scope.selector}
                  count={scope.groups.reduce((n, g) => n + g.tokens.length, 0)}
                  level={1}
                  open={isOpen(sid)}
                  onToggle={toggle}
                >
                  {groups}
                </TreeNode>
              );
            })}
          </TreeNode>
        );
      })}
    </div>
  );
}
