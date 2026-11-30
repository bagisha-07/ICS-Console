import React, { useContext } from "react";
import { componentTokens } from "../tokens.js";
import { TokenRow } from "../TokenTree.jsx";

export const DocCtx = React.createContext({ theme: "light", onRef: () => {}, onCopy: () => {} });

export function Example({ title, children, stack, center }) {
  return (
    <section className="example">
      {title && <h3 className="example-title">{title}</h3>}
      <div className={`example-preview ${stack ? "example-preview--stack" : ""} ${center ? "example-preview--center" : ""}`}>
        {children}
      </div>
    </section>
  );
}

export function TokenUsage({ prefixes }) {
  const { theme, onRef, onCopy } = useContext(DocCtx);
  const tokens = componentTokens(prefixes);
  if (!tokens.length) return null;
  return (
    <section className="example">
      <h3 className="example-title">
        Component tokens used <span className="count-chip">{tokens.length}</span>
      </h3>
      <p className="example-sub">
        From <code>tokens/components.css</code>. Click a <code>var(--…)</code> reference to trace it back through the semantic and primitive layers.
      </p>
      <div className="token-table">
        {tokens.map((t) => (
          <TokenRow key={t.name} token={t} theme={theme} onRef={onRef} onCopy={onCopy} />
        ))}
      </div>
    </section>
  );
}

export function DocPage({ item, children }) {
  return (
    <article className={`doc ${item.kind === "page" ? "doc--wide" : ""}`}>
      <header className="doc-header">
        <span className={`kind-chip kind-chip--${item.kind}`}>{item.kindLabel}</span>
        <h1>{item.label}</h1>
        <p>{item.description}</p>
      </header>
      {children}
      {item.tokens?.length > 0 && <TokenUsage prefixes={item.tokens} />}
    </article>
  );
}
