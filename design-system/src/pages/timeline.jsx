import React from "react";
import { Example } from "./Doc.jsx";
import { SetupProgress, Timeline, TimelineMarker, TIMELINE_STATUSES } from "ics-design-system";

// Content of Figma ICS_1.04 › Shipping Lane › "Setup" (4837:46621).
export const LANE_SETUP_STEPS = [
  { id: "source", title: "Connect an artifact source", detail: "Test-registry-01", status: "complete" },
  { id: "sync", title: "Sync a version", detail: "Checking the artifact source…", status: "in-progress" },
  { id: "stage", title: "Add a stage", detail: "You may rename stages like alpha, beta, gama, prod. as per your need.", status: "current" },
  { id: "islands", title: "Choose target islands", status: "upcoming" },
  { id: "activate", title: "Activate the lane", status: "upcoming" },
];

export function TimelineMarkerPage() {
  return (
    <Example title="Statuses">
      {TIMELINE_STATUSES.map((s, i) => (
        <div key={s} className="marker-demo">
          <TimelineMarker status={s} index={i + 1} />
          <code>{s}</code>
        </div>
      ))}
    </Example>
  );
}

export function TimelinePage() {
  return (
    <>
      <Example title="Lane setup (from Figma)" stack>
        <Timeline steps={LANE_SETUP_STEPS} label="Lane setup" />
      </Example>
      <Example title="All done" stack>
        <Timeline
          label="Deployment"
          steps={["Build", "Test", "Stage", "Release"].map((t) => ({ title: t, status: "complete" }))}
        />
      </Example>
      <Example title="Not started" stack>
        <Timeline
          label="Onboarding"
          steps={[
            { title: "Create account", status: "current", detail: "Takes about a minute." },
            { title: "Invite team", status: "upcoming" },
            { title: "Connect billing", status: "upcoming" },
          ]}
        />
      </Example>
    </>
  );
}

export function SetupProgressPage() {
  return (
    <>
      <Example title="Expanded (click the chevron to collapse)" stack>
        <SetupProgress
          title="Finish setting up this lane"
          summary="2 of 5 done. Deploy a version turns on after the last step."
          steps={LANE_SETUP_STEPS}
        />
      </Example>
      <Example title="Collapsed by default" stack>
        <SetupProgress
          title="Finish setting up this lane"
          summary="2 of 5 done. Deploy a version turns on after the last step."
          steps={LANE_SETUP_STEPS}
          defaultOpen={false}
        />
      </Example>
    </>
  );
}
