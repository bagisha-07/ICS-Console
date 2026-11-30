import React, { useEffect, useState } from "react";
import { Example } from "./Doc.jsx";
import { Icon } from "ics-design-system";
import {
  Avatar, Badge, Button, Checkbox, Input, Label, Progress, Radio,
  Separator, Skeleton, Switch, Textarea, Tooltip,
} from "ics-design-system";

export function ButtonPage() {
  return (
    <>
      <Example title="Variants">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
      </Example>
      <Example title="Sizes">
        <Button size="sm">Small</Button>
        <Button>Medium</Button>
        <Button size="lg">Large</Button>
        <Button size="icon" variant="outline" aria-label="Add"><Icon name="plus" /></Button>
      </Example>
      <Example title="With icon · Disabled">
        <Button><Icon name="mail" /> Login with email</Button>
        <Button variant="outline"><Icon name="download" /> Export</Button>
        <Button disabled>Disabled</Button>
        <Button variant="outline" disabled>Disabled</Button>
      </Example>
    </>
  );
}

export function InputPage() {
  return (
    <>
      <Example title="Default" stack>
        <Input placeholder="Email" type="email" style={{ maxWidth: 320 }} />
      </Example>
      <Example title="States" stack>
        <Input defaultValue="Filled value" style={{ maxWidth: 320 }} />
        <Input placeholder="Invalid" invalid defaultValue="not-an-email" style={{ maxWidth: 320 }} />
        <Input placeholder="Disabled" disabled style={{ maxWidth: 320 }} />
        <Input type="file" style={{ maxWidth: 320 }} />
      </Example>
    </>
  );
}

export function TextareaPage() {
  return (
    <Example title="Default" stack>
      <Textarea placeholder="Type your message here." style={{ maxWidth: 420 }} />
      <Textarea placeholder="Disabled" disabled style={{ maxWidth: 420 }} />
    </Example>
  );
}

export function LabelPage() {
  return (
    <Example title="Label">
      <Label htmlFor="lbl-demo">Your email address</Label>
    </Example>
  );
}

export function CheckboxPage() {
  return (
    <Example title="States" stack>
      <Checkbox id="cb1" label="Accept terms and conditions" />
      <Checkbox id="cb2" label="Checked by default" defaultChecked />
      <Checkbox id="cb3" label="Disabled" disabled />
    </Example>
  );
}

export function RadioPage() {
  return (
    <Example title="Radio group" stack>
      <Radio id="r1" name="density" label="Default" defaultChecked />
      <Radio id="r2" name="density" label="Comfortable" />
      <Radio id="r3" name="density" label="Compact" />
      <Radio id="r4" name="density" label="Disabled" disabled />
    </Example>
  );
}

export function SwitchPage() {
  return (
    <Example title="States" stack>
      <Switch label="Airplane mode" />
      <Switch label="Notifications" defaultChecked />
      <Switch label="Disabled" disabled />
    </Example>
  );
}

export function BadgePage() {
  return (
    <Example title="Variants">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="success"><Icon name="check" /> Success</Badge>
      <Badge variant="warning">Warning</Badge>
    </Example>
  );
}

export function AvatarPage() {
  return (
    <>
      <Example title="Sizes">
        <Avatar name="Ana Lopez" size="sm" />
        <Avatar name="Ana Lopez" />
        <Avatar name="Ana Lopez" size="lg" />
        <Avatar />
      </Example>
      <Example title="Tinted fallback (chart tokens)">
        <Avatar name="Kai Chen" tone="var(--chart-1)" size="lg" />
        <Avatar name="Mo Ali" tone="var(--chart-2)" size="lg" />
        <Avatar name="Sam Roy" tone="var(--chart-3)" size="lg" />
        <Avatar name="Lee Park" tone="var(--chart-5)" size="lg" />
      </Example>
    </>
  );
}

export function SeparatorPage() {
  return (
    <Example title="Horizontal & vertical" stack>
      <div>
        <div style={{ fontWeight: 500 }}>Design System</div>
        <div className="muted">An open-source token library.</div>
      </div>
      <Separator />
      <div style={{ display: "flex", gap: 16, height: 20, alignItems: "center" }}>
        <span>Blog</span><Separator vertical /><span>Docs</span><Separator vertical /><span>Source</span>
      </div>
    </Example>
  );
}

export function SkeletonPage() {
  return (
    <Example title="Loading card">
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <Skeleton style={{ width: 48, height: 48, borderRadius: "var(--radius-round)" }} />
        <div style={{ display: "grid", gap: 8 }}>
          <Skeleton style={{ width: 240, height: 16 }} />
          <Skeleton style={{ width: 180, height: 16 }} />
        </div>
      </div>
    </Example>
  );
}

export function ProgressPage() {
  const [v, setV] = useState(13);
  useEffect(() => {
    const t = setInterval(() => setV((x) => (x >= 100 ? 8 : x + 17)), 1200);
    return () => clearInterval(t);
  }, []);
  return (
    <Example title="Animated" stack>
      <div style={{ maxWidth: 420, width: "100%" }}><Progress value={Math.min(v, 100)} /></div>
      <div style={{ maxWidth: 420, width: "100%" }}><Progress value={66} /></div>
    </Example>
  );
}

export function TooltipPage() {
  return (
    <Example title="Hover or focus the triggers" center>
      <Tooltip content="Add to library"><Button variant="outline">Hover me</Button></Tooltip>
      <Tooltip content="Shown below" side="bottom"><Button variant="outline">Bottom</Button></Tooltip>
      <Tooltip content="Copy"><Button variant="ghost" size="icon" aria-label="Copy"><Icon name="copy" /></Button></Tooltip>
    </Example>
  );
}

export function TypographyPage() {
  return (
    <Example title="Type roles (semantic tokens)" stack>
      <div className="type-row"><code>--text-display</code><span style={{ fontSize: "var(--text-display)", fontWeight: "var(--font-weight-bold)", letterSpacing: "var(--letter-spacing-tight)", lineHeight: "var(--leading-heading)" }}>Display</span></div>
      <div className="type-row"><code>--text-heading-lg</code><span style={{ fontSize: "var(--text-heading-lg)", fontWeight: "var(--weight-heading)", lineHeight: "var(--leading-heading)" }}>Heading large</span></div>
      <div className="type-row"><code>--text-heading-md</code><span style={{ fontSize: "var(--text-heading-md)", fontWeight: "var(--weight-heading)", lineHeight: "var(--leading-heading)" }}>Heading medium</span></div>
      <div className="type-row"><code>--text-heading-sm</code><span style={{ fontSize: "var(--text-heading-sm)", fontWeight: "var(--weight-heading)" }}>Heading small</span></div>
      <div className="type-row"><code>--text-body-lg</code><span style={{ fontSize: "var(--text-body-lg)" }}>Body large — The quick brown fox jumps over the lazy dog.</span></div>
      <div className="type-row"><code>--text-body</code><span style={{ fontSize: "var(--text-body)" }}>Body — The quick brown fox jumps over the lazy dog.</span></div>
      <div className="type-row"><code>--text-caption</code><span style={{ fontSize: "var(--text-caption)", color: "var(--muted-foreground)" }}>Caption — Last updated 2 minutes ago</span></div>
      <div className="type-row"><code>--font-mono</code><span style={{ fontFamily: "var(--font-mono)" }}>const token = "var(--primary)";</span></div>
    </Example>
  );
}
