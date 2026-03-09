import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { bouncy, smooth } from "../lib/spring-configs";

interface SuccessToastProps {
  message?: string;
  /** After how many frames to start fading out (relative to toast appearance) */
  fadeOutAt?: number;
}

/** Renders via <Sequence> — frame=0 is when the toast first appears. */
export const SuccessToast: React.FC<SuccessToastProps> = ({
  message = "Function saved successfully",
  fadeOutAt = 60,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slide in from right with bounce
  const enterProgress = spring({
    frame,
    fps,
    config: bouncy,
    durationInFrames: 25,
  });

  const translateX = interpolate(enterProgress, [0, 1], [340, 0]);

  // Fade out at the end
  const opacity = interpolate(
    frame,
    [fadeOutAt, fadeOutAt + 15],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Checkmark draw: stroke-dashoffset goes from 28 to 0
  const checkProgress = spring({
    frame: frame - 5,
    fps,
    config: smooth,
    durationInFrames: 20,
  });
  const dashOffset = interpolate(checkProgress, [0, 1], [28, 0]);

  return (
    <div
      style={{
        position: "absolute",
        right: 24,
        bottom: 24,
        transform: `translateX(${translateX}px)`,
        opacity,
        display: "flex",
        alignItems: "center",
        gap: 12,
        backgroundColor: "#0D1F18",
        border: "1px solid #1A4A32",
        borderRadius: 10,
        padding: "12px 18px",
        boxShadow: "0 4px 24px rgba(0,0,0,0.4), 0 0 0 1px rgba(16,185,129,0.15)",
        minWidth: 260,
        zIndex: 50,
      }}
    >
      {/* Animated checkmark circle */}
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          backgroundColor: "rgba(16, 185, 129, 0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <polyline
            points="3,8 6.5,11.5 13,5"
            stroke="#10B981"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="28"
            strokeDashoffset={dashOffset}
          />
        </svg>
      </div>

      <div>
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: "#E2E8F0",
            fontFamily: "Inter, sans-serif",
          }}
        >
          {message}
        </div>
        <div
          style={{
            fontSize: 11,
            color: "#4A7C62",
            fontFamily: "Inter, sans-serif",
            marginTop: 2,
          }}
        >
          Your function is ready to use.
        </div>
      </div>
    </div>
  );
};
