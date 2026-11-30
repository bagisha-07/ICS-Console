// Page: Shipping Lanes, empty state. Figma ICS_1.04 › Shipping Lane › "3 Empty (no lanes yet)" (4827:34585).
// A page is composition + data only. All styling lives in the design-system components.
import React, { useState } from "react";
import {
  Avatar, BrandLogo, Breadcrumb, BreadcrumbBar, Button, Card, ConsoleLayout, ConsoleTopBar,
  DropdownMenu, EmptyState, Icon, PageHeader, SidebarNav, SidebarNavGroup, SidebarNavItem,
  TopBarSelect, useToast,
} from "ics-design-system";
import { CONSOLE_NAV, ORG_ID, REGIONS } from "./consoleNav.js";

const ACTIVE = "shipping-lanes";
const LANES_DESCRIPTION = "A lane ships one artifact from a registry to your islands, stage by stage.";

export default function ShippingLanesEmpty() {
  const toast = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [region, setRegion] = useState(REGIONS[0]);
  const stop = (e) => e.preventDefault();

  const copyOrgId = () => {
    navigator.clipboard?.writeText(ORG_ID).catch(() => {});
    toast({ title: "Organization ID copied", description: ORG_ID, variant: "success" });
  };

  const topBar = (
    <ConsoleTopBar logo={<BrandLogo src="/brand/ics-logo-mark.png" name="Island Computing Services" onClick={stop} />}>
      <TopBarSelect icon="building" value={ORG_ID} trailing="copy" onCopy={copyOrgId} copyLabel="Copy organization ID" />
      <DropdownMenu
        align="end"
        label="Region"
        trigger={<TopBarSelect icon="globe" value={region} aria-label={`Region: ${region}`} />}
        items={REGIONS.map((r) => ({ label: r, icon: r === region ? "check" : "globe", onSelect: () => setRegion(r) }))}
      />
      <DropdownMenu
        align="end"
        label="Account"
        trigger={
          <Button variant="ghost" size="icon" aria-label="Account menu">
            <Avatar initials="CN" />
          </Button>
        }
        items={[
          { label: "Profile", icon: "user" },
          { label: "Settings", icon: "sliders" },
          "separator",
          { label: "Log out", icon: "logout" },
        ]}
      />
    </ConsoleTopBar>
  );

  const breadcrumbBar = (
    <BreadcrumbBar sidebarOpen={sidebarOpen} onToggleSidebar={() => setSidebarOpen((o) => !o)}>
      <Breadcrumb items={[{ label: "Console Home", onClick: stop }, { label: "Shipping Lanes" }]} />
    </BreadcrumbBar>
  );

  const sidebar = (
    <SidebarNav
      footer={
        <>
          <Icon name="copyright" />
          2025 Island Computing Services
        </>
      }
    >
      {CONSOLE_NAV.map((entry, i) =>
        entry.group ? (
          <SidebarNavGroup key={`g${i}`} label={entry.group}>
            {entry.items.map((item) => (
              <SidebarNavItem key={item.id} {...item} active={item.id === ACTIVE} onClick={stop} />
            ))}
          </SidebarNavGroup>
        ) : (
          <SidebarNavItem key={entry.id} {...entry} active={entry.id === ACTIVE} onClick={stop} />
        )
      )}
    </SidebarNav>
  );

  return (
    <ConsoleLayout topBar={topBar} breadcrumbBar={breadcrumbBar} sidebar={sidebar} sidebarOpen={sidebarOpen}>
      <PageHeader
        title="Shipping Lanes"
        description={
          <>
            {LANES_DESCRIPTION}{" "}
            <a href="#" onClick={stop}>Learn how lanes work</a>
          </>
        }
      />
      <Card flush>
        <EmptyState
          icon="ship"
          title="No shipping lanes yet"
          description={`${LANES_DESCRIPTION} Create your first lane to get started.`}
          actions={
            <>
              <Button size="sm" onClick={() => toast({ title: "Create shipping lane", description: "The lane wizard isn’t built yet." })}>
                <Icon name="plus" /> Create shipping lane
              </Button>
              <Button size="sm" variant="outline">
                <Icon name="bookOpen" /> Learn how lanes work
              </Button>
            </>
          }
        />
      </Card>
    </ConsoleLayout>
  );
}
