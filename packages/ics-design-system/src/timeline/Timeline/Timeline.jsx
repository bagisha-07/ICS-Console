import React from "react";
import { TimelineStep } from "../TimelineStep/TimelineStep.jsx";
import "./Timeline.css";

/**
 * Horizontal step timeline.
 * steps: [{ id?, title, detail?, status: "complete" | "in-progress" | "current" | "upcoming" }]
 */
export function Timeline({ steps, label = "Progress" }) {
  return (
    <ol className="ds-timeline" aria-label={label}>
      {steps.map((step, i) => (
        <TimelineStep
          key={step.id ?? i}
          index={i + 1}
          title={step.title}
          detail={step.detail}
          status={step.status}
          isFirst={i === 0}
          isLast={i === steps.length - 1}
        />
      ))}
    </ol>
  );
}
