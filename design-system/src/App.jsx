import React, { useCallback, useEffect, useMemo, useState } from "react";
import { LAYERS, countTokens } from "./tokens.js";
import TokenTree from "./TokenTree.jsx";
import { ATOMS, FOUNDATIONS, MOLECULES, ORGANISMS, PAGES, SCREENS, UI_ITEMS } from "./registry.js";
import { DocCtx, DocPage } from "./pages/Doc.jsx";
import { Icon } from "ics-design-system";
import { ToastProvider } from "ics-design-system";

const DEFAULT_ROUTE = "tokens/all";
const TOKEN_ROUTES = [
  { id: "tokens/all", label: "All tokens", layers: LAYERS },
  ...LAYERS.map((l) => ({ id: `tokens/${l.id}`, label: `${l.title}`, layers: [l], step: l.step })),
];

function readRoute() {
  return window.location.hash.replace(/^#\/?/, "") || DEFAULT_ROUTE;
}

function useRoute() {
  const [route, setRoute] = useState(readRoute);
  useEffect(() => {
    const f = () => setRoute(readRoute());
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  return route;
}

const go = (id) => (window.location.hash = `#/${id}`);

function readTheme() {
  const fromUrl = new URLSearchParams(window.location.search).get("theme");
  if (fromUrl === "dark" || fromUrl === "light") return fromUrl;
  try {
    return localStorage.getItem("ds-theme") || "light";
  } catch {
    return "light";
  }
}

const NAV = [
  {
    title: "Design tokens",
    icon: "palette",
    items: TOKEN_ROUTES.map((r) => ({
      id: r.id,
      label: r.step ? `${r.step} · ${r.label}` : r.label,
      count: r.layers.reduce((n, l) => n + countTokens(l), 0),
    })),
  },
  { title: "Foundations", icon: "bookOpen", items: FOUNDATIONS },
  { title: "Atoms", icon: "atom", items: ATOMS },
  { title: "Molecules", icon: "molecule", items: MOLECULES },
  { title: "Components", icon: "grid", items: ORGANISMS },
  { title: "Pages", icon: "layers", items: PAGES },
];

export default function App() {
  const route = useRoute();
  const [theme, setTheme] = useState(readTheme);
  const [tokenSearch, setTokenSearch] = useState("");
  const [navFilter, setNavFilter] = useState("");
  const [navOpen, setNavOpen] = useState(false);
  const [copied, setCopied] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem("ds-theme", theme);
    } catch {}
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    // On narrow screens the panel is an overlay drawer, so close it after navigating.
    if (window.matchMedia("(max-width: 860px)").matches) setNavOpen(false);
    document.querySelector(".main")?.scrollTo({ top: 0 });
  }, [route]);

  const onRef = useCallback((name) => {
    setTokenSearch(name);
    if (!readRoute().startsWith("tokens/all")) go("tokens/all");
  }, []);

  const onCopy = useCallback((name) => {
    navigator.clipboard?.writeText(`var(${name})`).catch(() => {});
    setCopied(name);
    setTimeout(() => setCopied((c) => (c === name ? null : c)), 1400);
  }, []);

  const tokenRoute = TOKEN_ROUTES.find((r) => r.id === route);
  const uiItem = UI_ITEMS.find((i) => i.id === route);
  const current = tokenRoute ? { section: "Design tokens", label: tokenRoute.label } : uiItem ? { section: uiItem.kindLabel + "s", label: uiItem.label } : null;

  const q = navFilter.trim().toLowerCase();
  const nav = useMemo(
    () => NAV.map((s) => ({ ...s, items: s.items.filter((i) => !q || i.label.toLowerCase().includes(q)) })).filter((s) => s.items.length),
    [q]
  );

  // Full-screen page preview (no explorer chrome), e.g. #/screen/shipping-lanes-empty
  const screen = route.startsWith("screen/") && SCREENS[route.slice("screen/".length)];
  if (screen) {
    const Screen = screen;
    return (
      <div className={`screen-root ${theme === "dark" ? "dark" : ""}`}>
        <ToastProvider>
          <Screen />
        </ToastProvider>
      </div>
    );
  }

  return (
    <div className={`shell ${theme === "dark" ? "dark" : ""} ${navOpen ? "nav-open" : ""}`}>
      <ToastProvider>
        <aside id="ds-nav" className="nav" aria-label="Design system navigation" aria-hidden={!navOpen}>
          <div className="nav-brand">
            <span className="brand-mark"><Icon name="layers" size={16} /></span>
            <div>
              <div className="nav-brand-title">Design System</div>
              <div className="nav-brand-sub">shadcn/ui · 3-layer tokens</div>
            </div>
          </div>

          <div className="nav-search">
            <Icon name="search" size={14} />
            <input className="ds-input" placeholder="Filter…" value={navFilter} onChange={(e) => setNavFilter(e.target.value)} aria-label="Filter navigation" />
          </div>

          <nav className="nav-sections">
            {nav.map((section) => (
              <div key={section.title} className="nav-section">
                <div className="nav-section-title">
                  <Icon name={section.icon} size={14} />
                  {section.title}
                  <span className="nav-section-count">{section.items.length}</span>
                </div>
                {section.items.map((item) => (
                  <a key={item.id} href={`#/${item.id}`} className="nav-item" aria-current={route === item.id ? "page" : undefined}>
                    <span>{item.label}</span>
                    {item.count != null && <span className="nav-item-count">{item.count}</span>}
                  </a>
                ))}
              </div>
            ))}
            {nav.length === 0 && <div className="nav-empty">Nothing matches “{navFilter}”.</div>}
          </nav>
        </aside>
        <div className="nav-scrim" onClick={() => setNavOpen(false)} />
        <button
          type="button"
          className="nav-fab ds-btn ds-btn--outline ds-btn--icon"
          onClick={() => setNavOpen((o) => !o)}
          aria-expanded={navOpen}
          aria-controls="ds-nav"
          aria-label={navOpen ? "Collapse sidebar" : "Expand sidebar"}
          title={navOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          <Icon name={navOpen ? "x" : "menu"} />
        </button>

        <main className="main">
          <header className="topbar">
            <div className="crumbs">
              {current ? (<><span className="muted">{current.section}</span><Icon name="chevronRight" size={14} className="muted" /><span>{current.label}</span></>) : "Not found"}
            </div>
            <button
              type="button"
              className="ds-btn ds-btn--outline ds-btn--sm"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              aria-label="Toggle theme"
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} />
              {theme === "dark" ? "Light" : "Dark"}
            </button>
          </header>

          <div className="content">
            <DocCtx.Provider value={{ theme, onRef, onCopy }}>
              {tokenRoute && (
                <article className="doc doc--wide">
                  <header className="doc-header">
                    <span className="kind-chip kind-chip--token">Design tokens</span>
                    <h1>{tokenRoute.label}</h1>
                    <p>
                      {tokenRoute.layers.length > 1
                        ? "Every token across the three layers. Primitives feed semantic tokens, which feed component tokens. Click a name to copy it, or a var(--…) reference to trace it."
                        : tokenRoute.layers[0].description}
                    </p>
                  </header>
                  {tokenRoute.layers.length > 1 && (
                    <div className="layer-flow">
                      {LAYERS.map((l, i) => (
                        <React.Fragment key={l.id}>
                          <a href={`#/tokens/${l.id}`} className="layer-card">
                            <span className="layer-step">{l.step}</span>
                            <span className="layer-title">{l.title}</span>
                            <span className="layer-count">{countTokens(l)} tokens</span>
                            <code>{l.file}</code>
                          </a>
                          {i < LAYERS.length - 1 && <Icon name="chevronRight" size={18} className="layer-arrow" />}
                        </React.Fragment>
                      ))}
                    </div>
                  )}
                  <TokenTree layers={tokenRoute.layers} theme={theme} search={tokenSearch} setSearch={setTokenSearch} onRef={onRef} onCopy={onCopy} />
                </article>
              )}
              {uiItem && (
                <DocPage item={uiItem}>
                  <uiItem.Page />
                </DocPage>
              )}
              {!current && (
                <div className="doc">
                  <h1>Page not found</h1>
                  <a href={`#/${DEFAULT_ROUTE}`}>Go to tokens</a>
                </div>
              )}
            </DocCtx.Provider>
          </div>
        </main>

        {copied && <div className="copied" role="status">Copied <code>var({copied})</code></div>}
      </ToastProvider>
    </div>
  );
}
