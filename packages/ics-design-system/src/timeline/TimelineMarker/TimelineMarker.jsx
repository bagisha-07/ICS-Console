import React from "react";
import { Icon } from "../../components/Icon.jsx";
import "./TimelineMarker.css";

/** Step statuses, in the order a step moves through them. */
export const TIMELINE_STATUSES = ["upcoming", "current", "in-progress", "complete"];

const STATUS_LABEL = {
  complete: "Completed",
  "in-progress": "In progress",
  current: "Current step",
  upcoming: "Not started",
};

/**
 * The circle on a timeline.
 * complete → check · in-progress → spinning loader · current/upcoming → step number.
 */
export function TimelineMarker({ status = "upcoming", index }) {
  return (
    <span className="ds-timeline-marker" data-status={status}>
      {status === "complete" && <Icon name="check" />}
      {status === "in-progress" && <Icon name="loader" />}
      {(status === "current" || status === "upcoming") && <span aria-hidden="true">{index}</span>}
      <span className="ds-timeline-marker-label">{STATUS_LABEL[status]}</span>
    </span>
  );
}
