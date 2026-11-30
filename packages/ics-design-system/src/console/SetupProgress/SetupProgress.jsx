import React, { useId, useState } from "react";
import { Button } from "../../components/ds.jsx";
import { Icon } from "../../components/Icon.jsx";
import { Timeline } from "../../timeline/Timeline/Timeline.jsx";
import "./SetupProgress.css";

/**
 * Collapsible "finish setting up" card: title + summary + collapse button, then a Timeline.
 * Figma: ICS_1.04 › Shipping Lane › "Setup" (4837:46621).
 */
export function SetupProgress({ title, summary, steps, defaultOpen = true, label }) {
  const [open, setOpen] = useState(defaultOpen);
  const bodyId = useId();
  return (
    <section className="ds-setup-progress" aria-label={title}>
      <header className="ds-setup-progress-header">
        <div className="ds-setup-progress-heading">
          <h2 className="ds-setup-progress-title">{title}</h2>
          {summary && <p className="ds-setup-progress-summary">{summary}</p>}
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="ds-btn--sm ds-setup-progress-toggle"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={bodyId}
          aria-label={open ? "Collapse setup steps" : "Expand setup steps"}
        >
          <Icon name="chevronUp" />
        </Button>
      </header>
      {open && (
        <div id={bodyId}>
          <Timeline steps={steps} label={label ?? title} />
        </div>
      )}
    </section>
  );
}
