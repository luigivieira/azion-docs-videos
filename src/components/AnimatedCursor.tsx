import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { RIPPLE_DURATION } from "../lib/timing";

export type CursorType = "pointer" | "hand";

export interface Waypoint {
  /** Absolute frame number within the composition */
  frame: number;
  x: number;
  y: number;
  /** "click" waypoints trigger ripple + press animation */
  type?: "move" | "click";
  cursor?: CursorType;
}

interface AnimatedCursorProps {
  waypoints: Waypoint[];
}

/** Eases between two waypoints using inOut quad, per segment. */
function interpolateSegment(
  frame: number,
  waypoints: Waypoint[],
  key: "x" | "y"
): number {
  if (waypoints.length === 0) return 0;
  if (waypoints.length === 1) return waypoints[0][key];

  const clamped = Math.max(
    waypoints[0].frame,
    Math.min(frame, waypoints[waypoints.length - 1].frame)
  );

  for (let i = 0; i < waypoints.length - 1; i++) {
    const a = waypoints[i];
    const b = waypoints[i + 1];
    if (clamped >= a.frame && clamped <= b.frame) {
      return interpolate(clamped, [a.frame, b.frame], [a[key], b[key]], {
        easing: Easing.inOut(Easing.quad),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
  }

  return waypoints[waypoints.length - 1][key];
}

/** Determine which cursor type is active at the current frame. */
function getCursorType(frame: number, waypoints: Waypoint[]): CursorType {
  let current: CursorType = "pointer";
  for (const wp of waypoints) {
    if (wp.frame <= frame && wp.cursor) {
      current = wp.cursor;
    }
  }
  return current;
}

const PointerSVG = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 22 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3 2L19 11.5L11.5 13L8 20L3 2Z"
      fill="white"
      stroke="#1a1a2e"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

const HandSVG = () => (
  <svg width="18" height="22" viewBox="0 0 18 22" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Index finger (pointing up) */}
    <rect x="6" y="0" width="4" height="13" rx="2" fill="white" stroke="#444" strokeWidth="1.1"/>
    {/* Middle finger */}
    <rect x="10" y="3" width="4" height="10" rx="2" fill="white" stroke="#444" strokeWidth="1.1"/>
    {/* Ring finger */}
    <rect x="2" y="4" width="4" height="9" rx="2" fill="white" stroke="#444" strokeWidth="1.1"/>
    {/* Palm covering the base of all fingers */}
    <path d="M2 11 Q2 9 5 9 L13 9 Q16 9 16 13 L16 17 Q16 21 12 21 L6 21 Q2 21 2 17 Z"
      fill="white" stroke="#444" strokeWidth="1.1" strokeLinejoin="round"/>
  </svg>
);

export const AnimatedCursor: React.FC<AnimatedCursorProps> = ({
  waypoints,
}) => {
  const frame = useCurrentFrame();

  if (waypoints.length === 0) return null;

  const x = interpolateSegment(frame, waypoints, "x");
  const y =
    interpolateSegment(frame, waypoints, "y") +
    Math.sin(frame * 0.9) * 0.5; // subtle human jitter

  const cursorType = getCursorType(frame, waypoints);

  // Active click: find most recent click waypoint within RIPPLE_DURATION frames
  const activeClick = [...waypoints]
    .reverse()
    .find(
      (w) => w.type === "click" && frame >= w.frame && frame < w.frame + RIPPLE_DURATION
    );

  // Press scale: cursor shrinks on click frames
  const pressProgress =
    activeClick && frame < activeClick.frame + 4
      ? interpolate(frame - activeClick.frame, [0, 2, 4], [0, 1, 0], {
          extrapolateRight: "clamp",
        })
      : 0;
  const scale = 1 - pressProgress * 0.2;

  // Trail ghosts: 3 ghost cursors fading behind
  const trails = [
    { offset: -3, opacity: 0.15 },
    { offset: -6, opacity: 0.08 },
    { offset: -9, opacity: 0.04 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 200,
      }}
    >
      {/* Trail ghosts */}
      {trails.map(({ offset, opacity }) => {
        const tx = interpolateSegment(frame + offset, waypoints, "x");
        const ty =
          interpolateSegment(frame + offset, waypoints, "y") +
          Math.sin((frame + offset) * 0.9) * 0.5;
        return (
          <div
            key={offset}
            style={{
              position: "absolute",
              left: tx,
              top: ty,
              opacity,
              transform: "scale(1)",
              transformOrigin: "0 0",
            }}
          >
            {cursorType === "pointer" ? <PointerSVG /> : <HandSVG />}
          </div>
        );
      })}

      {/* Ripple ring on click */}
      {activeClick && (
        <div
          style={{
            position: "absolute",
            left: activeClick.x - 24,
            top: activeClick.y - 24,
            width: 48,
            height: 48,
            borderRadius: "50%",
            border: "2px solid rgba(123, 92, 245, 0.7)",
            opacity: interpolate(
              frame - activeClick.frame,
              [0, RIPPLE_DURATION],
              [0.9, 0],
              { extrapolateRight: "clamp" }
            ),
            transform: `scale(${interpolate(
              frame - activeClick.frame,
              [0, RIPPLE_DURATION],
              [0.3, 2.2],
              { extrapolateRight: "clamp" }
            )})`,
          }}
        />
      )}

      {/* Main cursor */}
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          transform: `scale(${scale})`,
          transformOrigin: "0 0",
        }}
      >
        {cursorType === "pointer" ? <PointerSVG /> : <HandSVG />}
      </div>
    </div>
  );
};
