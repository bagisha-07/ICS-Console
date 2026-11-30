import React, { useState } from "react";
import { Example } from "./Doc.jsx";
import { Icon } from "ics-design-system";
import {
  Alert, Avatar, Badge, Button, Checkbox, DropdownMenu, FormField, Input,
  Label, Popover, Radio, Switch, Tabs, Textarea, useToast,
} from "ics-design-system";

export function FormFieldPage() {
  const [email, setEmail] = useState("");
  const invalid = email.length > 0 && !/^\S+@\S+\.\S+$/.test(email);
  return (
    <>
      <Example title="Label + input + helper text" stack>
        <div style={{ maxWidth: 360, width: "100%" }}>
          <FormField id="ff-email" label="Email" hint="We’ll never share your email." error={invalid ? "Enter a valid email address." : null}>
            <Input id="ff-email" placeholder="you@example.com" value={email} invalid={invalid} onChange={(e) => setEmail(e.target.value)} />
          </FormField>
        </div>
      </Example>
      <Example title="Textarea field" stack>
        <div style={{ maxWidth: 360, width: "100%" }}>
          <FormField id="ff-bio" label="Bio" hint="You can @mention other users.">
            <Textarea id="ff-bio" placeholder="Tell us a little about yourself" />
          </FormField>
        </div>
      </Example>
    </>
  );
}

export function SearchBarPage() {
  return (
    <Example title="Input + icon + button" stack>
      <form className="search-bar" onSubmit={(e) => e.preventDefault()}>
        <div className="search-bar-field">
          <Icon name="search" size={16} />
          <Input placeholder="Search components…" aria-label="Search" />
        </div>
        <Button type="submit">Search</Button>
      </form>
      <form className="search-bar" onSubmit={(e) => e.preventDefault()}>
        <Input type="email" placeholder="Email" aria-label="Email" />
        <Button variant="outline" type="submit">Subscribe</Button>
      </form>
    </Example>
  );
}

export function ChoiceGroupPage() {
  return (
    <>
      <Example title="Checkbox group" stack>
        <Label>Notify me about</Label>
        <Checkbox id="cg1" label="Mentions" defaultChecked />
        <Checkbox id="cg2" label="Direct messages" defaultChecked />
        <Checkbox id="cg3" label="All new messages" />
      </Example>
      <Example title="Radio group" stack>
        <Label>Plan</Label>
        <Radio id="cg-r1" name="plan" label="Starter — free" defaultChecked />
        <Radio id="cg-r2" name="plan" label="Pro — $12 / month" />
        <Radio id="cg-r3" name="plan" label="Enterprise — contact us" />
      </Example>
      <Example title="Switch row" stack>
        <div className="setting-row">
          <div>
            <div style={{ fontWeight: 500 }}>Marketing emails</div>
            <div className="muted">Receive emails about new products and features.</div>
          </div>
          <Switch defaultChecked />
        </div>
      </Example>
    </>
  );
}

export function AlertPage() {
  return (
    <Example title="Variants" stack>
      <Alert title="Heads up!">You can add components to your app using the CLI.</Alert>
      <Alert variant="info" title="New version available">Version 2.4 adds container queries.</Alert>
      <Alert variant="success" title="Payment received">Your invoice #1042 has been paid.</Alert>
      <Alert variant="warning" title="Storage almost full">You’ve used 92% of your 10 GB quota.</Alert>
      <Alert variant="destructive" title="Something went wrong">Your session has expired. Please log in again.</Alert>
    </Example>
  );
}

export function TabsPage() {
  return (
    <Example title="Tabs" stack>
      <Tabs
        tabs={[
          { value: "account", label: "Account", content: <p className="muted">Make changes to your account here. Click save when you’re done.</p> },
          { value: "password", label: "Password", content: <p className="muted">Change your password here. After saving, you’ll be logged out.</p> },
          { value: "billing", label: "Billing", content: <p className="muted">Manage your plan and payment methods.</p> },
        ]}
      />
    </Example>
  );
}

export function DropdownPage() {
  const toast = useToast();
  return (
    <>
      <Example title="Dropdown menu (click)">
        <DropdownMenu
          label="My account"
          trigger={<Button variant="outline">Open menu <Icon name="chevronDown" /></Button>}
          items={[
            { label: "Profile", icon: "user", shortcut: "⇧⌘P" },
            { label: "Billing", icon: "card", shortcut: "⌘B" },
            { label: "Settings", icon: "sliders", shortcut: "⌘S" },
            "separator",
            { label: "Log out", icon: "logout", onSelect: () => toast({ title: "Logged out" }) },
            { label: "Delete account", icon: "trash", destructive: true, onSelect: () => toast({ title: "Account deletion requested", variant: "destructive" }) },
          ]}
        />
        <DropdownMenu
          align="start"
          trigger={<Button variant="ghost" size="icon" aria-label="More"><Icon name="more" /></Button>}
          items={[{ label: "Edit" }, { label: "Duplicate", shortcut: "⌘D" }, "separator", { label: "Archive" }]}
        />
      </Example>
      <Example title="Popover">
        <Popover trigger={<Button variant="outline">Dimensions</Button>}>
          <div style={{ display: "grid", gap: 12 }}>
            <div>
              <div style={{ fontWeight: 500 }}>Dimensions</div>
              <div className="muted">Set the dimensions for the layer.</div>
            </div>
            <FormField id="pw" label="Width"><Input id="pw" defaultValue="100%" /></FormField>
            <FormField id="ph" label="Height"><Input id="ph" defaultValue="25px" /></FormField>
          </div>
        </Popover>
      </Example>
    </>
  );
}

export function ToastPage() {
  const toast = useToast();
  return (
    <Example title="Trigger a toast (bottom-right)">
      <Button variant="outline" onClick={() => toast({ title: "Event created", description: "Sunday, December 03, 2026 at 9:00 AM", action: "Undo" })}>Default</Button>
      <Button variant="outline" onClick={() => toast({ title: "Saved successfully", variant: "success" })}>Success</Button>
      <Button variant="outline" onClick={() => toast({ title: "Low disk space", description: "Free up space to keep syncing.", variant: "warning" })}>Warning</Button>
      <Button variant="outline" onClick={() => toast({ title: "Upload failed", description: "The file exceeds 25 MB.", variant: "destructive" })}>Error</Button>
    </Example>
  );
}

export function UserChipPage() {
  return (
    <>
      <Example title="User row">
        <div className="user-row">
          <Avatar name="Sofia Davis" tone="var(--chart-1)" />
          <div>
            <div style={{ fontWeight: 500 }}>Sofia Davis</div>
            <div className="muted">m@example.com</div>
          </div>
          <Badge variant="secondary">Owner</Badge>
        </div>
      </Example>
      <Example title="Avatar group">
        <div className="ds-avatar-group">
          <Avatar name="Ana Lopez" tone="var(--chart-1)" />
          <Avatar name="Kai Chen" tone="var(--chart-2)" />
          <Avatar name="Mo Ali" tone="var(--chart-3)" />
          <Avatar name="+ 4" />
        </div>
      </Example>
    </>
  );
}
