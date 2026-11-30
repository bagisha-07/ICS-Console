// Design-system components. Styling comes exclusively from src/styles/components.css,
// which reads the component tokens in tokens/components.css.
import React, { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon.jsx";

export const cx = (...c) => c.filter(Boolean).join(" ");

// ---------- Atoms ----------
export function Button({ variant = "default", size = "md", className, children, ...p }) {
  return (
    <button
      type="button"
      className={cx("ds-btn", variant !== "default" && `ds-btn--${variant}`, size !== "md" && `ds-btn--${size}`, className)}
      {...p}
    >
      {children}
    </button>
  );
}

export const Input = React.forwardRef(function Input({ className, invalid, ...p }, ref) {
  return <input ref={ref} className={cx("ds-input", className)} aria-invalid={invalid || undefined} {...p} />;
});

export function Textarea({ className, ...p }) {
  return <textarea className={cx("ds-input ds-textarea", className)} {...p} />;
}

export function Label({ className, ...p }) {
  return <label className={cx("ds-label", className)} {...p} />;
}

export function Checkbox({ label, id, ...p }) {
  return (
    <label className="ds-choice" htmlFor={id}>
      <input id={id} type="checkbox" className="ds-checkbox" {...p} />
      {label && <span>{label}</span>}
    </label>
  );
}

export function Radio({ label, id, ...p }) {
  return (
    <label className="ds-choice" htmlFor={id}>
      <input id={id} type="radio" className="ds-radio" {...p} />
      {label && <span>{label}</span>}
    </label>
  );
}

/** Controlled (`checked` + `onCheckedChange`) or uncontrolled (`defaultChecked`). */
export function Switch({ checked, defaultChecked = false, onCheckedChange, label, disabled, id, ...rest }) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  const toggle = () => {
    const next = !on;
    if (checked === undefined) setInner(next);
    onCheckedChange?.(next);
  };
  return (
    <label className="ds-choice">
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={on}
        disabled={disabled}
        className="ds-switch"
        onClick={toggle}
        {...rest}
      >
        <span className="ds-switch-thumb" />
      </button>
      {label && <span>{label}</span>}
    </label>
  );
}

export function Badge({ variant = "default", className, ...p }) {
  return <span className={cx("ds-badge", `ds-badge--${variant}`, className)} {...p} />;
}

/** `initials` overrides the initials derived from `name`. */
export function Avatar({ name = "", initials: forced, size = "md", tone }) {
  const initials = (
    forced ??
    name
      .split(" ")
      .map((s) => s[0])
      .join("")
  )
    .slice(0, 2)
    .toUpperCase();
  return (
    <span className={cx("ds-avatar", `ds-avatar--${size}`, tone && "ds-avatar--tone")} title={name} style={tone ? { "--tone": tone } : undefined}>
      {initials || <Icon name="user" size={14} />}
    </span>
  );
}

export const Separator = ({ vertical }) => (
  <div role="separator" className={cx("ds-separator", vertical && "ds-separator--vertical")} />
);

export const Skeleton = ({ className, style }) => <div className={cx("ds-skeleton", className)} style={style} />;

export function Progress({ value = 0 }) {
  return (
    <div className="ds-progress" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className="ds-progress-indicator" style={{ width: `${value}%` }} />
    </div>
  );
}

export function Tooltip({ content, side = "top", children }) {
  return (
    <span className="ds-tooltip-wrap">
      {children}
      <span role="tooltip" className={cx("ds-tooltip", `ds-tooltip--${side}`)}>
        {content}
      </span>
    </span>
  );
}

// ---------- Molecule-level building blocks ----------
export function FormField({ id, label, hint, error, children }) {
  return (
    <div className="ds-field">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? <p className="ds-field-error">{error}</p> : hint && <p className="ds-field-hint">{hint}</p>}
    </div>
  );
}

const ALERT_ICON = { default: "info", info: "info", success: "checkCircle", warning: "triangle", destructive: "alert" };
export function Alert({ variant = "default", title, children }) {
  return (
    <div role="alert" className={cx("ds-alert", `ds-alert--${variant}`)}>
      <Icon name={ALERT_ICON[variant]} size={16} />
      <div>
        <div className="ds-alert-title">{title}</div>
        {children && <div className="ds-alert-description">{children}</div>}
      </div>
    </div>
  );
}

/** tabs: [{ value, label, content }]. Controlled (`value` + `onValueChange`) or uncontrolled (`defaultValue`). */
export function Tabs({ tabs, value: controlled, defaultValue, onValueChange }) {
  const [inner, setInner] = useState(defaultValue ?? tabs[0].value);
  const value = controlled ?? inner;
  const setValue = (v) => {
    if (controlled === undefined) setInner(v);
    onValueChange?.(v);
  };
  return (
    <div className="ds-tabs">
      <div role="tablist" className="ds-tabs-list">
        {tabs.map((t) => (
          <button
            key={t.value}
            type="button"
            role="tab"
            aria-selected={value === t.value}
            className="ds-tabs-trigger"
            onClick={() => setValue(t.value)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="ds-tabs-content">
        {tabs.find((t) => t.value === value)?.content}
      </div>
    </div>
  );
}

function useDismiss(open, setOpen, ref) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen, ref]);
}

export function DropdownMenu({ trigger, label, items, align = "start" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useDismiss(open, setOpen, ref);
  return (
    <div className="ds-menu-wrap" ref={ref}>
      {React.cloneElement(trigger, { onClick: () => setOpen((o) => !o), "aria-expanded": open })}
      {open && (
        <div role="menu" className={cx("ds-popover ds-menu", align === "end" && "ds-menu--end")}>
          {label && <div className="ds-menu-label">{label}</div>}
          {items.map((it, i) =>
            it === "separator" ? (
              <div key={i} className="ds-menu-separator" />
            ) : (
              <button
                key={i}
                type="button"
                role="menuitem"
                className={cx("ds-menu-item", it.destructive && "ds-menu-item--destructive")}
                onClick={() => {
                  it.onSelect?.();
                  setOpen(false);
                }}
              >
                {it.icon && <Icon name={it.icon} size={16} />}
                <span>{it.label}</span>
                {it.shortcut && <kbd className="ds-menu-shortcut">{it.shortcut}</kbd>}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}

export function Popover({ trigger, children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useDismiss(open, setOpen, ref);
  return (
    <div className="ds-menu-wrap" ref={ref}>
      {React.cloneElement(trigger, { onClick: () => setOpen((o) => !o), "aria-expanded": open })}
      {open && <div className="ds-popover ds-popover--panel">{children}</div>}
    </div>
  );
}

// ---------- Overlays (rendered inside the themed shell, not portalled) ----------
export function Dialog({ open, onClose, title, description, children, footer }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="ds-overlay" onMouseDown={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} className="ds-dialog" onMouseDown={(e) => e.stopPropagation()}>
        <button type="button" className="ds-dialog-close" onClick={onClose} aria-label="Close">
          <Icon name="x" size={16} />
        </button>
        <div className="ds-dialog-header">
          <h2 className="ds-dialog-title">{title}</h2>
          {description && <p className="ds-dialog-description">{description}</p>}
        </div>
        {children}
        {footer && <div className="ds-dialog-footer">{footer}</div>}
      </div>
    </div>
  );
}

export function Sheet({ open, onClose, title, description, children, footer }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="ds-overlay ds-overlay--sheet" onMouseDown={onClose}>
      <aside role="dialog" aria-modal="true" aria-label={title} className="ds-sheet" onMouseDown={(e) => e.stopPropagation()}>
        <button type="button" className="ds-dialog-close" onClick={onClose} aria-label="Close">
          <Icon name="x" size={16} />
        </button>
        <div className="ds-dialog-header">
          <h2 className="ds-dialog-title">{title}</h2>
          {description && <p className="ds-dialog-description">{description}</p>}
        </div>
        <div className="ds-sheet-body">{children}</div>
        {footer && <div className="ds-dialog-footer">{footer}</div>}
      </aside>
    </div>
  );
}

/** `flush` removes the card's own padding, for content that brings its own (empty states, tables). */
export function Card({ title, description, action, children, footer, className, flush }) {
  return (
    <div className={cx("ds-card", flush && "ds-card--flush", className)}>
      {(title || description) && (
        <div className="ds-card-header">
          <div>
            {title && <div className="ds-card-title">{title}</div>}
            {description && <div className="ds-card-description">{description}</div>}
          </div>
          {action}
        </div>
      )}
      {children && <div className="ds-card-content">{children}</div>}
      {footer && <div className="ds-card-footer">{footer}</div>}
    </div>
  );
}

// ---------- Toasts ----------
const ToastCtx = React.createContext(() => {});
export const useToast = () => React.useContext(ToastCtx);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const push = (t) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((all) => [...all.slice(-2), { id, ...t }]);
    setTimeout(() => setToasts((all) => all.filter((x) => x.id !== id)), 4000);
  };
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="ds-toaster" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={cx("ds-toast", t.variant && `ds-toast--${t.variant}`)}>
            {t.variant && <Icon name={ALERT_ICON[t.variant] || "info"} size={16} />}
            <div className="ds-toast-body">
              <div className="ds-toast-title">{t.title}</div>
              {t.description && <div className="ds-toast-description">{t.description}</div>}
            </div>
            {t.action && (
              <Button size="sm" variant="outline" onClick={() => setToasts((a) => a.filter((x) => x.id !== t.id))}>
                {t.action}
              </Button>
            )}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
