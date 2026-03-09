import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  Sequence,
} from "remotion";
import { ConsoleLayout, DRAWER_W } from "../components/ConsoleLayout";
import { AnimatedCursor, type Waypoint } from "../components/AnimatedCursor";
import { CodeEditor } from "../components/CodeEditor";
import { FormField } from "../components/FormField";
import { SuccessToast } from "../components/SuccessToast";
import { smooth, bouncy } from "../lib/spring-configs";
import {
  V1,
  V1_DRAWER_SCROLL_MAX,
  CHARS_PER_SEC_NAME,
  CHARS_PER_SEC_CODE,
} from "../lib/timing";

// ─── Function code ─────────────────────────────────────────────────────────

const FUNCTION_CODE = `const handleRequest = async (_args) => {
  const id = Math.floor(Math.random() * 1025) + 1;

  const res = await fetch(\`https://pokeapi.co/api/v2/pokemon/\${id}\`);
  const data = await res.json();

  const name = data.name.charAt(0).toUpperCase() + data.name.slice(1);
  const types = data.types.map(t => t.type.name).join(", ");

  const html = \`
    <div style="font-family: sans-serif; text-align: center; padding: 2rem;">
      <img src="\${data.sprites.front_default}" alt="\${name}" width="256" height="256" style="image-rendering: pixelated;" />
      <h1>\${name}</h1>
      <p>\${types}</p>
    </div>\`;

  return new Response(html, {
    headers: { "content-type": "text/html;charset=UTF-8" }
  });
};

addEventListener("fetch", event => {
  return event.respondWith(handleRequest(event.args));
});`;

// ─── Shared styles ─────────────────────────────────────────────────────────

const tabRow = (activeTab: string) => (
  <div style={{ display: "flex", borderBottom: "1px solid #2A2A2A" }}>
    {["Main Settings", "Code", "Arguments"].map((tab) => {
      const isActive = tab === activeTab;
      return (
        <div
          key={tab}
          style={{
            padding: "8px 16px",
            fontSize: 13,
            fontFamily: "Inter, sans-serif",
            fontWeight: isActive ? 600 : 400,
            color: isActive ? "#E8E8E8" : "#606060",
            borderBottom: isActive ? "2px solid #E8E8E8" : "2px solid transparent",
            marginBottom: -1,
            cursor: "default",
          }}
        >
          {tab}
        </div>
      );
    })}
  </div>
);

const breadcrumb = (
  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
    <span style={{ fontSize: 13, color: "#E8E8E8", fontFamily: "Inter, sans-serif", fontWeight: 500 }}>Functions</span>
    <svg width="6" height="10" viewBox="0 0 6 10" fill="none"><path d="M1 1l4 4-4 4" stroke="#606060" strokeWidth="1.3" strokeLinecap="round"/></svg>
    <span style={{ fontSize: 13, color: "#F3652B", fontFamily: "Inter, sans-serif", fontWeight: 500 }}>Create</span>
  </div>
);

const pageSubtitle = (
  <p style={{ fontSize: 11, color: "#505050", fontFamily: "Inter, sans-serif", margin: "0 0 16px" }}>
    Configure function code, triggers, and execution settings.
  </p>
);

const formFooter = (saveScale = 1) => (
  <div
    style={{
      height: 52,
      backgroundColor: "#141414",
      borderTop: "1px solid #2A2A2A",
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: 10,
      paddingRight: 32,
      marginLeft: -32,
      marginRight: -32,
      flexShrink: 0,
    }}
  >
    <button type="button" style={{ background: "none", border: "none", color: "#808080", fontSize: 13, fontFamily: "Inter, sans-serif", cursor: "default", padding: "8px 16px" }}>
      Cancel
    </button>
    <button
      type="button"
      style={{
        backgroundColor: "#F3652B",
        border: "none",
        borderRadius: 6,
        padding: "8px 20px",
        color: "white",
        fontSize: 13,
        fontWeight: 600,
        fontFamily: "Inter, sans-serif",
        cursor: "default",
        transform: `scale(${saveScale})`,
      }}
    >
      Save
    </button>
  </div>
);

// ─── Scene: Functions list ─────────────────────────────────────────────────

const FunctionsListScene: React.FC<{
  visibleFrom?: number;
  visibleUntil?: number;
  withFunction?: boolean;
}> = ({ visibleFrom = 0, visibleUntil, withFunction = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [visibleFrom, visibleFrom + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = visibleUntil
    ? interpolate(frame, [visibleUntil - 8, visibleUntil], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  const enterProgress = spring({ frame: frame - visibleFrom, fps, config: smooth, durationInFrames: 20 });
  const rowProgress = spring({ frame: frame - (visibleFrom + 8), fps, config: bouncy, durationInFrames: 18 });

  return (
    <div style={{ position: "absolute", inset: 0, opacity: Math.min(fadeIn, fadeOut), padding: "24px 32px" }}>
      {/* Header row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 16,
          opacity: enterProgress,
          transform: `translateY(${interpolate(enterProgress, [0, 1], [8, 0])}px)`,
        }}
      >
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: "#E8E8E8", margin: 0, fontFamily: "Inter, sans-serif" }}>
            Functions
          </h1>
          <p style={{ fontSize: 12, color: "#606060", margin: "4px 0 0", fontFamily: "Inter, sans-serif" }}>
            Define and manage functions that execute code in response to firewall or application events.
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 12, color: "#F3652B", fontFamily: "Inter, sans-serif", fontWeight: 500 }}>Get Help</span>
          <button
            type="button"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              backgroundColor: "#F3652B",
              border: "none",
              borderRadius: 6,
              padding: "8px 16px",
              color: "white",
              fontSize: 12,
              fontWeight: 600,
              fontFamily: "Inter, sans-serif",
              cursor: "default",
            }}
          >
            <span style={{ fontSize: 14 }}>+</span> Function
          </button>
        </div>
      </div>

      {/* Search */}
      <div style={{ marginBottom: 14, opacity: enterProgress }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, backgroundColor: "#1A1A1A", border: "1px solid #2A2A2A", borderRadius: 6, padding: "7px 12px", width: 220 }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="5" cy="5" r="3.5" stroke="#505050" strokeWidth="1.2"/><path d="M8 8l2.5 2.5" stroke="#505050" strokeWidth="1.2" strokeLinecap="round"/></svg>
          <span style={{ fontSize: 12, color: "#404040", fontFamily: "Inter, sans-serif" }}>Search keywords...</span>
        </div>
      </div>

      {/* Table */}
      <div style={{ border: "1px solid #2A2A2A", borderRadius: 8, overflow: "hidden", opacity: enterProgress }}>
        {/* Table header */}
        <div style={{ display: "grid", gridTemplateColumns: "2.5fr 1fr 1fr 1fr 1fr 1.2fr 1.2fr 1fr 1.5fr 1.5fr 32px", backgroundColor: "#1A1A1A", borderBottom: "1px solid #2A2A2A", padding: "9px 16px", gap: 8 }}>
          {["Name","ID","Version","Ref. Count","Vendor","Language","Initiator Type","Status","Last Editor","Last Modified",""].map((col) => (
            <span key={col} style={{ fontSize: 11, fontWeight: 600, color: "#505050", fontFamily: "Inter, sans-serif" }}>{col}</span>
          ))}
        </div>

        {withFunction ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2.5fr 1fr 1fr 1fr 1fr 1.2fr 1.2fr 1fr 1.5fr 1.5fr 32px",
              padding: "12px 16px",
              gap: 8,
              alignItems: "center",
              opacity: rowProgress,
              transform: `translateY(${interpolate(rowProgress, [0, 1], [8, 0])}px)`,
            }}
          >
            <span style={{ fontSize: 13, color: "#E8E8E8", fontFamily: "Inter, sans-serif" }}>PokemonOfTheDay-Function</span>
            <span style={{ fontSize: 12, color: "#505050", fontFamily: "Inter, sans-serif" }}>51499</span>
            <span style={{ fontSize: 12, color: "#505050", fontFamily: "Inter, sans-serif" }}>—</span>
            <span style={{ fontSize: 12, color: "#505050", fontFamily: "Inter, sans-serif" }}>0</span>
            <span style={{ fontSize: 12, color: "#505050", fontFamily: "Inter, sans-serif" }}>—</span>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 10, fontWeight: 700, backgroundColor: "#2A2200", color: "#F5C518", padding: "2px 4px", borderRadius: 3, fontFamily: "Inter, sans-serif" }}>JS</span>
              <span style={{ fontSize: 12, color: "#808080", fontFamily: "Inter, sans-serif" }}>JavaScript</span>
            </div>
            <span style={{ fontSize: 12, color: "#505050", fontFamily: "Inter, sans-serif" }}>application</span>
            <div>
              <span style={{ fontSize: 11, fontWeight: 600, color: "#10B981", backgroundColor: "rgba(16,185,129,0.12)", padding: "3px 8px", borderRadius: 4, fontFamily: "Inter, sans-serif" }}>Active</span>
            </div>
            <span style={{ fontSize: 12, color: "#505050", fontFamily: "Inter, sans-serif" }}>you</span>
            <span style={{ fontSize: 12, color: "#505050", fontFamily: "Inter, sans-serif" }}>just now</span>
            <div/>
          </div>
        ) : (
          <div style={{ padding: "44px 16px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect x="3" y="7" width="30" height="22" rx="3" stroke="#2A2A2A" strokeWidth="1.5"/><path d="M10 18h6M10 23h9" stroke="#3A3A3A" strokeWidth="1.5" strokeLinecap="round"/></svg>
            <p style={{ fontSize: 13, color: "#404040", fontFamily: "Inter, sans-serif", margin: 0 }}>No functions found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Scene: Main Settings tab ───────────────────────────────────────────────

const MainSettingsScene: React.FC<{ visibleFrom: number; visibleUntil: number }> = ({
  visibleFrom,
  visibleUntil,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(
    frame,
    [visibleFrom, visibleFrom + 10, visibleUntil - 6, visibleUntil],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const enterProgress = spring({ frame: frame - visibleFrom, fps, config: smooth, durationInFrames: 18 });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        transform: `translateY(${interpolate(enterProgress, [0, 1], [10, 0])}px)`,
        padding: "20px 32px 0",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {breadcrumb}
      {pageSubtitle}
      {tabRow("Main Settings")}

      <div style={{ flex: 1, overflowY: "hidden", paddingTop: 16 }}>
        {/* General section */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", backgroundColor: "#1A1A1A", border: "1px solid #2A2A2A", borderRadius: 8, padding: "20px 24px", gap: 24, marginBottom: 12 }}>
          <div>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: "#E8E8E8", margin: "0 0 6px", fontFamily: "Inter, sans-serif" }}>General</h3>
            <p style={{ fontSize: 12, color: "#606060", margin: 0, fontFamily: "Inter, sans-serif", lineHeight: 1.5 }}>
              Create Functions that run closer to users to use with Application or Firewall.
            </p>
          </div>
          <div>
            <FormField
              label="Name"
              fullText="PokemonOfTheDay-Function"
              focusFrame={V1.nameFieldFocus}
              typingStartFrame={V1.nameTypingStart}
              charsPerSecond={CHARS_PER_SEC_NAME}
              placeholder="My Function"
              hint="Give a unique and descriptive name to identify the Function."
            />
          </div>
        </div>

        {/* Runtime section */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", backgroundColor: "#1A1A1A", border: "1px solid #2A2A2A", borderRadius: 8, padding: "20px 24px", gap: 24 }}>
          <div>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: "#E8E8E8", margin: "0 0 6px", fontFamily: "Inter, sans-serif" }}>Runtime</h3>
            <p style={{ fontSize: 12, color: "#606060", margin: 0, fontFamily: "Inter, sans-serif", lineHeight: 1.5 }}>
              The execution runtime used to run your Function.
            </p>
          </div>
          <div>
            <label style={{ fontSize: 11, fontWeight: 500, color: "#606060", fontFamily: "Inter, sans-serif", textTransform: "uppercase" as const, letterSpacing: "0.05em", display: "block", marginBottom: 6 }}>Runtime</label>
            <div style={{ display: "flex", alignItems: "center", backgroundColor: "#111", border: "1px solid #2A2A2A", borderRadius: 6, padding: "9px 12px", justifyContent: "space-between" }}>
              <span style={{ fontSize: 13, color: "#606060", fontFamily: "Inter, sans-serif" }}>JavaScript</span>
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><rect x="4" y="1" width="6" height="9" rx="1" stroke="#505050" strokeWidth="1.2"/><path d="M2 10v2a1 1 0 001 1h8a1 1 0 001-1v-2" stroke="#505050" strokeWidth="1.2"/></svg>
            </div>
            <p style={{ fontSize: 11, color: "#404040", fontFamily: "Inter, sans-serif", margin: "5px 0 0" }}>Currently, only JavaScript is supported.</p>
          </div>
        </div>
      </div>

      {formFooter()}
    </div>
  );
};

// ─── Scene: Code tab ────────────────────────────────────────────────────────

const CodeTabScene: React.FC<{ visibleFrom: number; visibleUntil: number }> = ({
  visibleFrom,
  visibleUntil,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(
    frame,
    [visibleFrom, visibleFrom + 10, visibleUntil - 6, visibleUntil],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const enterProgress = spring({ frame: frame - visibleFrom, fps, config: smooth, durationInFrames: 16 });
  const saveScale = frame >= V1.saveButtonClick && frame < V1.saveButtonClick + 5 ? 0.95 : 1;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        transform: `translateY(${interpolate(enterProgress, [0, 1], [8, 0])}px)`,
        padding: "20px 32px 0",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {breadcrumb}
      {pageSubtitle}
      {tabRow("Code")}

      {/* Two-panel editor */}
      <div style={{ flex: 1, display: "flex", marginLeft: -32, marginRight: -32, overflow: "hidden" }}>
        <div style={{ flex: "0 0 60%", borderRight: "1px solid #2A2A2A" }}>
          <CodeEditor
            code={FUNCTION_CODE}
            startFrame={V1.codeTypingStart}
            charsPerSecond={CHARS_PER_SEC_CODE}
            height={560}
          />
        </div>
        <div style={{ flex: "0 0 40%", backgroundColor: "#FFFFFF" }} />
      </div>

      {formFooter(saveScale)}
    </div>
  );
};

// ─── Cursor waypoints ───────────────────────────────────────────────────────
//
//  Canvas 1280×720  |  TopBar y 0–52  |  Content y 52–720
//  Drawer (open): x 0–260, center x=130
//
//  Sidebar layout (nav content translateY(-scrollOffset)):
//    Functions nav_y=888px; with V1_DRAWER_SCROLL_MAX=340
//    → canvas_y = 52(logo) + 888 - 340 + 18(center) = 618
//
//  After drawer closes (content area starts at y=52):
//    "+ Function" button: top-right area, x≈1162, y≈76
//  Main Settings form (padding 20px top, 32px left):
//    breadcrumb ~20px, subtitle ~32px → tabRow canvas_y ≈ 124
//    "Code" tab: "Main Settings" tab ≈120px wide → Code starts at x≈152, center x≈186, y≈138
//    Name field (right col of grid): x≈950, y≈248
//  Code editor (left panel, 60% width):
//    Two-panel starts below tabRow (~canvas_y 158) → click at x≈350, y≈340
//  Save button (form footer bottom): x≈1195, y≈694

const W: Waypoint[] = [
  { frame: 0,                            x: 640,  y: 360, cursor: "pointer" },

  // → hamburger (top-left, x≈20, y≈26)
  { frame: V1.hamburgerClick - 12,       x: 200,  y: 160, cursor: "pointer" },
  { frame: V1.hamburgerClick,            x: 20,   y: 26,  cursor: "pointer"    },
  { frame: V1.hamburgerClick + 3,        x: 20,   y: 26,  type: "click", cursor: "pointer" },

  // drawer opens — hover in middle of sidebar while it scrolls
  { frame: V1.drawerOpen + 5,            x: 130,  y: 380, cursor: "pointer" },
  { frame: V1.scrollStart,               x: 130,  y: 420, cursor: "pointer" },
  { frame: V1.scrollEnd,                 x: 130,  y: 560, cursor: "pointer" }, // drifts down as content scrolls up

  // → Functions (canvas_y=618 after scroll=340)
  { frame: V1.functionsClick - 8,        x: 130,  y: 595, cursor: "pointer"    },
  { frame: V1.functionsClick,            x: 130,  y: 618, cursor: "pointer"    },
  { frame: V1.functionsClick + 3,        x: 130,  y: 618, type: "click", cursor: "pointer" },

  // drawer closes
  { frame: V1.drawerClosed,              x: 130,  y: 618, cursor: "pointer" },

  // → "+ Function" button (top-right)
  { frame: V1.createButtonClick - 15,    x: 800,  y: 95,  cursor: "pointer" },
  { frame: V1.createButtonClick,         x: 1162, y: 76,  cursor: "pointer"    },
  { frame: V1.createButtonClick + 3,     x: 1162, y: 76,  type: "click", cursor: "pointer" },

  // → Name field (right column of General section)
  { frame: V1.nameFieldFocus - 10,       x: 700,  y: 200, cursor: "pointer" },
  { frame: V1.nameFieldFocus,            x: 950,  y: 248, cursor: "pointer"    },
  { frame: V1.nameFieldFocus + 3,        x: 950,  y: 248, type: "click", cursor: "pointer" },
  { frame: V1.nameTypingEnd + 5,         x: 950,  y: 248, cursor: "pointer" },

  // → "Code" tab (x≈186, y≈138 in canvas coords)
  { frame: V1.codeTabClick - 10,         x: 500,  y: 180, cursor: "pointer" },
  { frame: V1.codeTabClick,              x: 186,  y: 138, cursor: "pointer"    },
  { frame: V1.codeTabClick + 3,          x: 186,  y: 138, type: "click", cursor: "pointer" },

  // → code editor (left panel 0-768px wide, below tabRow)
  { frame: V1.codeEditorFocus - 6,       x: 280,  y: 260, cursor: "pointer" },
  { frame: V1.codeEditorFocus,           x: 350,  y: 340, cursor: "pointer"    },
  { frame: V1.codeEditorFocus + 3,       x: 350,  y: 340, type: "click", cursor: "pointer" },

  // stay near top of editor during typing
  { frame: V1.codeTypingStart + 60,      x: 380,  y: 320, cursor: "pointer" },
  { frame: V1.codeTypingEnd,             x: 380,  y: 320, cursor: "pointer" },

  // → Save (bottom-right, canvas_y=694)
  { frame: V1.saveButtonClick - 25,      x: 800,  y: 500, cursor: "pointer" },
  { frame: V1.saveButtonClick,           x: 1195, y: 694, cursor: "pointer"    },
  { frame: V1.saveButtonClick + 3,       x: 1195, y: 694, type: "click", cursor: "pointer" },

  // hold, then drift to center
  { frame: V1.backToList - 8,            x: 1195, y: 694, cursor: "pointer" },
  { frame: V1.end,                       x: 640,  y: 360, cursor: "pointer" },
];

// ─── Composition ────────────────────────────────────────────────────────────

export const Video1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Drawer open/close animation
  const openProgress = spring({ frame: frame - V1.hamburgerClick, fps, config: smooth, durationInFrames: 22 });
  const closeProgress = spring({ frame: frame - V1.functionsClick, fps, config: smooth, durationInFrames: 18 });

  const netProgress = openProgress - closeProgress;
  const drawerTranslateX = interpolate(netProgress, [0, 1], [-DRAWER_W, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Sidebar scroll
  const drawerScrollOffset = interpolate(
    frame,
    [V1.scrollStart, V1.scrollEnd],
    [0, V1_DRAWER_SCROLL_MAX],
    { easing: Easing.inOut(Easing.quad), extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const showList       = frame >= V1.listAppears;
  const showForm       = frame >= V1.formAppears;
  const showCodeTab    = frame >= V1.codeEditorAppears;
  const showFinalList  = frame >= V1.listWithFunction;

  return (
    <>
      <ConsoleLayout
        drawerTranslateX={drawerTranslateX}
        drawerScrollOffset={drawerScrollOffset}
        activeDrawerItem="edge-functions"
        hamburgerActive={frame >= V1.hamburgerClick && frame < V1.drawerClosed}
      >
        {showList && !showFinalList && (
          <FunctionsListScene
            visibleFrom={V1.listAppears}
            visibleUntil={showForm ? V1.formAppears : undefined}
          />
        )}

        {showForm && (
          <MainSettingsScene
            visibleFrom={V1.formAppears}
            visibleUntil={V1.codeEditorAppears}
          />
        )}

        {showCodeTab && !showFinalList && (
          <CodeTabScene
            visibleFrom={V1.codeEditorAppears}
            visibleUntil={V1.backToList}
          />
        )}

        {showFinalList && (
          <FunctionsListScene
            visibleFrom={V1.listWithFunction}
            withFunction
          />
        )}
      </ConsoleLayout>

      <Sequence from={V1.toastAppears} layout="none">
        <SuccessToast message="Function saved successfully" fadeOutAt={50} />
      </Sequence>

      <AnimatedCursor waypoints={W} />
    </>
  );
};
