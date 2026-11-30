import React, { useState } from "react";
import { Example } from "./Doc.jsx";
import { Icon } from "ics-design-system";
import {
  Avatar, Badge, Button, Card, Checkbox, Dialog, DropdownMenu, FormField,
  Input, Progress, Separator, Sheet, Switch, Tabs, useToast,
} from "ics-design-system";

export function CardPage() {
  return (
    <Example title="Cards">
      <div className="card-grid">
        <Card
          title="Create project"
          description="Deploy your new project in one click."
          footer={<><Button variant="outline">Cancel</Button><Button style={{ marginLeft: "auto" }}>Deploy</Button></>}
        >
          <div style={{ display: "grid", gap: 16 }}>
            <FormField id="cp-name" label="Name"><Input id="cp-name" placeholder="Name of your project" /></FormField>
            <FormField id="cp-fw" label="Framework"><Input id="cp-fw" placeholder="Next.js" /></FormField>
          </div>
        </Card>
        <Card title="Total revenue" description="+20.1% from last month" action={<Badge variant="success"><Icon name="arrowUp" /> 20.1%</Badge>}>
          <div className="stat">$45,231.89</div>
          <div style={{ marginTop: 16 }}><Progress value={72} /></div>
          <div className="muted" style={{ marginTop: 8 }}>72% of quarterly goal</div>
        </Card>
        <Card title="Notifications" description="You have 3 unread messages.">
          <div style={{ display: "grid", gap: 16 }}>
            {["Your call has been confirmed.", "You have a new message!", "Your subscription is expiring soon!"].map((m, i) => (
              <div key={m} className="notif">
                <span className="notif-dot" style={{ opacity: i === 2 ? 0.3 : 1 }} />
                <div>
                  <div style={{ fontWeight: 500 }}>{m}</div>
                  <div className="muted">{i + 1} hour{i ? "s" : ""} ago</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Example>
  );
}

export function DialogPage() {
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const toast = useToast();
  return (
    <>
      <Example title="Form dialog · Confirmation dialog">
        <Button variant="outline" onClick={() => setOpen(true)}>Edit profile</Button>
        <Button variant="destructive" onClick={() => setConfirm(true)}>Delete account</Button>
      </Example>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Edit profile"
        description="Make changes to your profile here. Click save when you’re done."
        footer={<><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={() => { setOpen(false); toast({ title: "Profile saved", variant: "success" }); }}>Save changes</Button></>}
      >
        <div style={{ display: "grid", gap: 16 }}>
          <FormField id="dl-name" label="Name"><Input id="dl-name" defaultValue="Pedro Duarte" /></FormField>
          <FormField id="dl-user" label="Username"><Input id="dl-user" defaultValue="@peduarte" /></FormField>
        </div>
      </Dialog>
      <Dialog
        open={confirm}
        onClose={() => setConfirm(false)}
        title="Are you absolutely sure?"
        description="This action cannot be undone. This will permanently delete your account and remove your data from our servers."
        footer={<><Button variant="outline" onClick={() => setConfirm(false)}>Cancel</Button><Button variant="destructive" onClick={() => setConfirm(false)}>Delete</Button></>}
      />
    </>
  );
}

export function SheetPage() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Example title="Side sheet">
        <Button variant="outline" onClick={() => setOpen(true)}>Open settings sheet</Button>
      </Example>
      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title="Workspace settings"
        description="Changes apply to everyone in the workspace."
        footer={<Button onClick={() => setOpen(false)}>Save</Button>}
      >
        <FormField id="sh-name" label="Workspace name"><Input id="sh-name" defaultValue="Acme Inc." /></FormField>
        <FormField id="sh-url" label="URL" hint="acme.example.com"><Input id="sh-url" defaultValue="acme" /></FormField>
        <Separator />
        <div className="setting-row"><span>Allow guest access</span><Switch /></div>
        <div className="setting-row"><span>Require 2FA</span><Switch defaultChecked /></div>
      </Sheet>
    </>
  );
}

const ROWS = [
  { id: "INV001", customer: "Olivia Martin", status: "Paid", method: "Credit card", amount: 250 },
  { id: "INV002", customer: "Jackson Lee", status: "Pending", method: "PayPal", amount: 150 },
  { id: "INV003", customer: "Isabella Nguyen", status: "Unpaid", method: "Bank transfer", amount: 350 },
  { id: "INV004", customer: "William Kim", status: "Paid", method: "Credit card", amount: 450 },
  { id: "INV005", customer: "Sofia Davis", status: "Paid", method: "PayPal", amount: 550 },
];
const STATUS = { Paid: "success", Pending: "warning", Unpaid: "destructive" };

export function TablePage() {
  const [sel, setSel] = useState(() => new Set(["INV002"]));
  const toggle = (id) => setSel((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const all = sel.size === ROWS.length;
  return (
    <Example title="Data table with selection" stack>
      <div className="table-toolbar">
        <Input placeholder="Filter invoices…" style={{ maxWidth: 260 }} />
        <span className="muted">{sel.size} of {ROWS.length} selected</span>
      </div>
      <div className="ds-table-wrap">
        <table className="ds-table">
          <caption>A list of your recent invoices.</caption>
          <thead>
            <tr>
              <th style={{ width: 32 }}><Checkbox id="t-all" checked={all} onChange={() => setSel(all ? new Set() : new Set(ROWS.map((r) => r.id)))} aria-label="Select all" /></th>
              <th>Invoice</th><th>Customer</th><th>Status</th><th>Method</th><th className="num">Amount</th><th />
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.id} data-selected={sel.has(r.id)}>
                <td><Checkbox id={`t-${r.id}`} checked={sel.has(r.id)} onChange={() => toggle(r.id)} aria-label={`Select ${r.id}`} /></td>
                <td style={{ fontWeight: 500 }}>{r.id}</td>
                <td>{r.customer}</td>
                <td><Badge variant={STATUS[r.status]}>{r.status}</Badge></td>
                <td className="muted">{r.method}</td>
                <td className="num">${r.amount.toFixed(2)}</td>
                <td>
                  <DropdownMenu
                    align="end"
                    trigger={<Button variant="ghost" size="icon" aria-label="Row actions"><Icon name="more" /></Button>}
                    items={[{ label: "Copy invoice ID", icon: "copy" }, { label: "View customer", icon: "user" }, "separator", { label: "Delete", icon: "trash", destructive: true }]}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Example>
  );
}

export function SidebarPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState("Inbox");
  const items = [
    { label: "Home", icon: "home" },
    { label: "Inbox", icon: "inbox", badge: "12" },
    { label: "Projects", icon: "folder" },
    { label: "Team", icon: "users" },
  ];
  return (
    <Example title="App sidebar (toggle collapse)">
      <div className="frame">
        <nav className="ds-sidebar" data-collapsed={collapsed}>
          <div className="ds-sidebar-section">
            <div className="ds-sidebar-item" style={{ cursor: "default" }}>
              <span className="brand-mark brand-mark--sm"><Icon name="layers" size={14} /></span>
              <span className="ds-sidebar-text" style={{ fontWeight: 600 }}>Acme Inc.</span>
            </div>
          </div>
          <div className="ds-sidebar-section">
            <div className="ds-sidebar-group-label">Platform</div>
            {items.map((it) => (
              <button key={it.label} type="button" className="ds-sidebar-item" aria-current={active === it.label ? "page" : undefined} onClick={() => setActive(it.label)} title={it.label}>
                <Icon name={it.icon} />
                <span className="ds-sidebar-text">{it.label}</span>
                {it.badge && !collapsed && <Badge variant="secondary">{it.badge}</Badge>}
              </button>
            ))}
          </div>
          <div className="ds-sidebar-section" style={{ marginTop: "auto" }}>
            <button type="button" className="ds-sidebar-item" title="Settings"><Icon name="sliders" /><span className="ds-sidebar-text">Settings</span></button>
            <div className="ds-sidebar-item" style={{ cursor: "default" }}>
              <Avatar name="Sofia Davis" size="sm" tone="var(--chart-1)" />
              <span className="ds-sidebar-text">Sofia Davis</span>
            </div>
          </div>
        </nav>
        <div className="frame-main">
          <Button variant="ghost" size="icon" onClick={() => setCollapsed((c) => !c)} aria-label="Toggle sidebar"><Icon name="menu" /></Button>
          <h2 style={{ margin: "16px 0 4px", fontSize: "var(--text-heading-sm)" }}>{active}</h2>
          <p className="muted" style={{ margin: 0 }}>Page content goes here.</p>
        </div>
      </div>
    </Example>
  );
}

export function SignInPage() {
  const toast = useToast();
  return (
    <Example title="Authentication card" center>
      <Card className="auth-card" title="Login to your account" description="Enter your email below to login to your account">
        <form style={{ display: "grid", gap: 16 }} onSubmit={(e) => { e.preventDefault(); toast({ title: "Signed in", variant: "success" }); }}>
          <FormField id="si-email" label="Email"><Input id="si-email" type="email" placeholder="m@example.com" required /></FormField>
          <FormField id="si-pw" label={<span style={{ display: "flex", width: "100%" }}>Password<a href="#" className="link-sm" onClick={(e) => e.preventDefault()}>Forgot your password?</a></span>}>
            <Input id="si-pw" type="password" required />
          </FormField>
          <Checkbox id="si-rem" label="Remember me" />
          <Button type="submit" style={{ width: "100%" }}>Login</Button>
          <Button variant="outline" style={{ width: "100%" }}>Login with Google</Button>
          <p className="muted" style={{ textAlign: "center", margin: 0 }}>Don’t have an account? <a href="#" className="link-sm" style={{ marginLeft: 0 }} onClick={(e) => e.preventDefault()}>Sign up</a></p>
        </form>
      </Card>
    </Example>
  );
}

export function SettingsPage() {
  return (
    <Example title="Settings page composition" stack>
      <Tabs
        tabs={[
          {
            value: "general",
            label: "General",
            content: (
              <Card title="Profile" description="This is how others will see you on the site." footer={<Button>Update profile</Button>}>
                <div style={{ display: "grid", gap: 16, maxWidth: 420 }}>
                  <div className="user-row"><Avatar name="Sofia Davis" size="lg" tone="var(--chart-1)" /><Button variant="outline" size="sm">Change avatar</Button></div>
                  <FormField id="st-name" label="Display name" hint="Your public display name."><Input id="st-name" defaultValue="Sofia Davis" /></FormField>
                </div>
              </Card>
            ),
          },
          {
            value: "notifications",
            label: "Notifications",
            content: (
              <Card title="Email notifications">
                <div style={{ display: "grid", gap: 16 }}>
                  <div className="setting-row"><div><div style={{ fontWeight: 500 }}>Communication emails</div><div className="muted">Receive emails about your account activity.</div></div><Switch defaultChecked /></div>
                  <Separator />
                  <div className="setting-row"><div><div style={{ fontWeight: 500 }}>Security emails</div><div className="muted">Receive emails about your account security.</div></div><Switch defaultChecked disabled /></div>
                </div>
              </Card>
            ),
          },
        ]}
      />
    </Example>
  );
}
