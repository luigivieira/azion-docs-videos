import React from "react";
import { interpolate } from "remotion";

// ─── Brand ─────────────────────────────────────────────────────────────────

const ORANGE = "#F3652B";

// ─── Sidebar item IDs ──────────────────────────────────────────────────────

export type SidebarItemId =
  | "home" | "marketplace" | "workloads"
  | "edge-application" | "variables"
  | "connectors" | "edge-dns" | "firewalls"
  | "object-storage" | "sql-database"
  | "edge-nodes"
  | "data-stream" | "edge-pulse" | "real-time-metrics" | "real-time-events"
  | "real-time-purge"
  | "certificate-manager" | "custom-pages" | "edge-services"
  | "edge-functions" | "network-lists" | "waf-rules";

// ─── Navigation data ───────────────────────────────────────────────────────

interface NavItem { id: SidebarItemId; label: string; badge?: string }
interface NavSection { title: string | null; items: NavItem[] }

const NAV: NavSection[] = [
  {
    title: null,
    items: [
      { id: "home", label: "Home" },
      { id: "marketplace", label: "Marketplace" },
      { id: "workloads", label: "Workloads" },
    ],
  },
  {
    title: "Build",
    items: [
      { id: "edge-application", label: "Applications" },
      { id: "variables", label: "Variables" },
    ],
  },
  {
    title: "Secure",
    items: [
      { id: "connectors", label: "Connectors" },
      { id: "edge-dns", label: "Edge DNS" },
      { id: "firewalls", label: "Firewalls" },
    ],
  },
  {
    title: "Store",
    items: [
      { id: "object-storage", label: "Object Storage" },
      { id: "sql-database", label: "SQL Database", badge: "Preview" },
    ],
  },
  {
    title: "Deploy",
    items: [{ id: "edge-nodes", label: "Edge Nodes" }],
  },
  {
    title: "Observe",
    items: [
      { id: "data-stream", label: "Data Stream" },
      { id: "edge-pulse", label: "Edge Pulse" },
      { id: "real-time-metrics", label: "Real-Time Metrics" },
      { id: "real-time-events", label: "Real-Time Events" },
    ],
  },
  {
    title: "Tools",
    items: [{ id: "real-time-purge", label: "Real-Time Purge" }],
  },
  {
    title: "Edge Libraries",
    items: [
      { id: "certificate-manager", label: "Certificate Manager" },
      { id: "custom-pages", label: "Custom Pages" },
      { id: "edge-services", label: "Edge Services" },
      { id: "edge-functions", label: "Functions" },
      { id: "network-lists", label: "Network Lists" },
      { id: "waf-rules", label: "WAF Rules" },
    ],
  },
];

// ─── Icons ─────────────────────────────────────────────────────────────────

const icons: Record<SidebarItemId, React.ReactNode> = {
  home: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 6L7 1l6 5v6a1 1 0 01-1 1H8.5v-3h-3v3H2a1 1 0 01-1-1V6z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
  marketplace: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="5" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.3"/><path d="M4 5V4a3 3 0 016 0v1" stroke="currentColor" strokeWidth="1.3"/></svg>,
  workloads: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.3"/><path d="M7 4v3l2 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  "edge-application": <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="2" width="12" height="9" rx="1" stroke="currentColor" strokeWidth="1.3"/><path d="M5 13h4M7 11v2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  variables: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 4l2 3-2 3M6 10h6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  connectors: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.3"/><path d="M2 7h10M7 2a7 7 0 000 10M7 2a7 7 0 010 10" stroke="currentColor" strokeWidth="1.1"/></svg>,
  "edge-dns": <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="2" width="12" height="3" rx="1" stroke="currentColor" strokeWidth="1.3"/><rect x="1" y="9" width="12" height="3" rx="1" stroke="currentColor" strokeWidth="1.3"/><path d="M4 3.5h1M4 10.5h1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  firewalls: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1l5 2v4c0 3-2.5 5.5-5 6-2.5-.5-5-3-5-6V3l5-2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
  "object-storage": <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><ellipse cx="7" cy="4" rx="5" ry="2" stroke="currentColor" strokeWidth="1.3"/><path d="M2 4v6c0 1.1 2.2 2 5 2s5-.9 5-2V4" stroke="currentColor" strokeWidth="1.3"/></svg>,
  "sql-database": <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><ellipse cx="7" cy="4" rx="5" ry="2" stroke="currentColor" strokeWidth="1.3"/><path d="M2 4v2c0 1.1 2.2 2 5 2s5-.9 5-2V4M2 8v2c0 1.1 2.2 2 5 2s5-.9 5-2V8" stroke="currentColor" strokeWidth="1.3"/></svg>,
  "edge-nodes": <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="2" stroke="currentColor" strokeWidth="1.3"/><circle cx="2" cy="3" r="1.5" stroke="currentColor" strokeWidth="1.2"/><circle cx="12" cy="3" r="1.5" stroke="currentColor" strokeWidth="1.2"/><circle cx="2" cy="11" r="1.5" stroke="currentColor" strokeWidth="1.2"/><circle cx="12" cy="11" r="1.5" stroke="currentColor" strokeWidth="1.2"/><path d="M3.3 4 5.3 5.8M10.7 4 8.7 5.8M3.3 10 5.3 8.2M10.7 10 8.7 8.2" stroke="currentColor" strokeWidth="1.1"/></svg>,
  "data-stream": <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 10c2-4 3-7 6-7s4 3 6-1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  "edge-pulse": <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h3l2-4 2 8 2-4h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  "real-time-metrics": <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 11l3-4 2 2 3-5 2 4 2-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  "real-time-events": <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="2" width="12" height="10" rx="1" stroke="currentColor" strokeWidth="1.3"/><path d="M1 5h12M5 2v3M9 2v3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>,
  "real-time-purge": <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M12 7A5 5 0 112 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/><path d="M12 4v3h-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  "certificate-manager": <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="1" width="12" height="9" rx="1" stroke="currentColor" strokeWidth="1.3"/><circle cx="7" cy="5.5" r="2" stroke="currentColor" strokeWidth="1.2"/><path d="M5 13l2-2 2 2" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/></svg>,
  "custom-pages": <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="1" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.3"/><path d="M4 5h6M4 7.5h4M4 10h5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>,
  "edge-services": <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.3"/><path d="M7 1v2M7 11v2M1 7h2M11 7h2M3 3l1.5 1.5M9.5 9.5L11 11M11 3l-1.5 1.5M4.5 9.5L3 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>,
  "edge-functions": <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 3c-.5 1 0 2 1 3s1 2 0 4M8 3c.5 1 .5 2 0 3s0 2.5 1.5 3M5 7h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  "network-lists": <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 4h10M2 7h7M2 10h9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  "waf-rules": <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1l4.5 1.5V7c0 2.5-2 4.5-4.5 5-2.5-.5-4.5-2.5-4.5-5V2.5L7 1z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M5 7l1.5 1.5 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
};

// ─── Top Bar ────────────────────────────────────────────────────────────────

interface TopBarProps {
  /** 0 = hamburger closed state, 1 = open */
  hamburgerActive?: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({ hamburgerActive = false }) => (
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: 52,
      backgroundColor: "#1C1C1C",
      borderBottom: "1px solid #2A2A2A",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      paddingLeft: 4,
      paddingRight: 16,
      zIndex: 30,
    }}
  >
    {/* Left: hamburger + logo */}
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div
        style={{
          width: 36,
          height: 36,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 6,
          backgroundColor: hamburgerActive ? "rgba(243,101,43,0.12)" : "transparent",
        }}
      >
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <path d="M0 1h16M0 6h16M0 11h16" stroke="#E0E0E0" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
      </div>
      <span
        style={{
          fontFamily: "Inter, sans-serif",
          fontWeight: 700,
          fontSize: 16,
          letterSpacing: "0.06em",
          color: ORANGE,
        }}
      >
        AZION
      </span>
    </div>

    {/* Right: actions */}
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 5,
          padding: "5px 12px",
          borderRadius: 6,
          backgroundColor: "transparent",
          color: "#E0E0E0",
          fontSize: 12,
          fontFamily: "Inter, sans-serif",
          fontWeight: 500,
        }}
      >
        <span style={{ fontSize: 14 }}>+</span> Create
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 5,
          padding: "5px 12px",
          borderRadius: 6,
          backgroundColor: "#2D2060",
          color: "#B8B0F0",
          fontSize: 12,
          fontFamily: "Inter, sans-serif",
          fontWeight: 500,
        }}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1l1.2 3.6H11L8.1 6.8l1.1 3.6L6 8.5l-3.2 1.9 1.1-3.6L1 4.6h3.8L6 1z" fill="#9C8CEC"/></svg>
        Copilot
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 5,
          padding: "5px 10px",
          border: "1px solid #333",
          borderRadius: 6,
          color: "#808080",
          fontSize: 12,
          fontFamily: "Inter, sans-serif",
        }}
      >
        <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M5.5 1a4.5 4.5 0 100 9A4.5 4.5 0 005.5 1zm0 2v2.5l2 1" stroke="#808080" strokeWidth="1.2" strokeLinecap="round"/></svg>
        Feedback
      </div>
      <div
        style={{
          width: 30,
          height: 30,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #F3652B, #9B59B6)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 11,
          fontFamily: "Inter, sans-serif",
          fontWeight: 700,
          color: "white",
        }}
      >
        LV
      </div>
    </div>
  </div>
);

// ─── Drawer ─────────────────────────────────────────────────────────────────

const DRAWER_W = 260;
const ITEM_H = 36;
const SECTION_HEADER_H = 28;

interface DrawerProps {
  /** -260 = fully closed, 0 = fully open */
  translateX: number;
  /** Pixels scrolled down within the nav content */
  scrollOffset: number;
  activeItem?: SidebarItemId;
}

export const Drawer: React.FC<DrawerProps> = ({
  translateX,
  scrollOffset,
  activeItem,
}) => {
  const backdropOpacity = interpolate(translateX, [-DRAWER_W, 0], [0, 0.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      {/* Backdrop */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: `rgba(0,0,0,${backdropOpacity})`,
          zIndex: 40,
          pointerEvents: "none",
        }}
      />

      {/* Drawer panel */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: DRAWER_W,
          height: "100%",
          backgroundColor: "#1C1C1C",
          borderRight: "1px solid #2A2A2A",
          transform: `translateX(${translateX}px)`,
          zIndex: 50,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Logo area */}
        <div
          style={{
            height: 52,
            display: "flex",
            alignItems: "center",
            paddingLeft: 10,
            gap: 10,
            borderBottom: "1px solid #2A2A2A",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 6,
              backgroundColor: ORANGE,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="14" height="12" viewBox="0 0 16 12" fill="none">
              <path d="M0 1h16M0 6h16M0 11h16" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </div>
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 700,
              fontSize: 15,
              letterSpacing: "0.06em",
              color: ORANGE,
            }}
          >
            AZION
          </span>
        </div>

        {/* Scrollable nav */}
        <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
          <div
            style={{
              transform: `translateY(${-scrollOffset}px)`,
              paddingTop: 8,
              paddingBottom: 16,
            }}
          >
            {NAV.map(({ title, items }) => (
              <div key={title ?? "_root"}>
                {title && (
                  <div
                    style={{
                      height: SECTION_HEADER_H,
                      display: "flex",
                      alignItems: "center",
                      paddingLeft: 16,
                      fontSize: 10,
                      fontFamily: "Inter, sans-serif",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#5A5A5A",
                    }}
                  >
                    {title}
                  </div>
                )}

                {items.map((item) => {
                  const isActive = item.id === activeItem;
                  return (
                    <div
                      key={item.id}
                      style={{
                        height: ITEM_H,
                        display: "flex",
                        alignItems: "center",
                        paddingLeft: 16,
                        paddingRight: 12,
                        gap: 10,
                        backgroundColor: isActive
                          ? "rgba(243,101,43,0.10)"
                          : "transparent",
                        color: isActive ? ORANGE : "#B0B0B0",
                        fontSize: 13,
                        fontFamily: "Inter, sans-serif",
                        fontWeight: isActive ? 500 : 400,
                      }}
                    >
                      <span style={{ flexShrink: 0, width: 16 }}>
                        {icons[item.id]}
                      </span>
                      <span style={{ flex: 1 }}>{item.label}</span>
                      {item.badge && (
                        <span
                          style={{
                            fontSize: 9,
                            fontWeight: 600,
                            color: "#808080",
                            border: "1px solid #444",
                            borderRadius: 4,
                            padding: "1px 5px",
                            fontFamily: "Inter, sans-serif",
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

// ─── Main Layout ────────────────────────────────────────────────────────────

interface ConsoleLayoutProps {
  children: React.ReactNode;
  drawerTranslateX?: number;
  drawerScrollOffset?: number;
  activeDrawerItem?: SidebarItemId;
  hamburgerActive?: boolean;
}

export const ConsoleLayout: React.FC<ConsoleLayoutProps> = ({
  children,
  drawerTranslateX = -DRAWER_W,
  drawerScrollOffset = 0,
  activeDrawerItem,
  hamburgerActive = false,
}) => (
  <div
    style={{
      width: 1280,
      height: 720,
      backgroundColor: "#141414",
      position: "relative",
      overflow: "hidden",
      fontFamily: "Inter, sans-serif",
    }}
  >
    <TopBar hamburgerActive={hamburgerActive} />

    {/* Page content — starts below topbar */}
    <div
      style={{
        position: "absolute",
        top: 52,
        left: 0,
        right: 0,
        bottom: 0,
      }}
    >
      {children}
    </div>

    {/* Drawer overlay */}
    <Drawer
      translateX={drawerTranslateX}
      scrollOffset={drawerScrollOffset}
      activeItem={activeDrawerItem}
    />
  </div>
);

// Export DRAWER_W for cursor coordinate calculations
export { DRAWER_W };
