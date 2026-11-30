import React from "react";
import { TimelineMarker } from "../TimelineMarker/TimelineMarker.jsx";
import "./TimelineStep.css";

/**
 * One step: connector — marker — connector, then title and optional detail.
 * The outer connectors of the first and last steps are hidden but keep their space,
 * so every marker stays centered in its column.
 */
export function TimelineStep({ index, title, detail, status = "upcoming", isFirst = false, isLast = false }) {
  return (
    <li className="ds-timeline-step" data-status={status} aria-current={status === "current" ? "step" : undefined}>
      <div className="ds-timeline-step-track">
        <span className="ds-timeline-connector" data-hidden={isFirst || undefined} />
        <TimelineMarker status={status} index={index} />
        <span className="ds-timeline-connector" data-hidden={isLast || undefined} />
      </div>
      <div className="ds-timeline-step-title">{title}</div>
      {detail && <div className="ds-timeline-step-detail">{detail}</div>}
    </li>
  );
}
