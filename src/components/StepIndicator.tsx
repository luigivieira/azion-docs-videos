import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { bouncy } from "../lib/spring-configs";

export const STEPS = [
  "Create Function",
  "Create Application",
  "Create Workload",
  "Test",
];

interface StepIndicatorProps {
  /** 0-indexed current step */
  currentStep: number;
  /** Absolute frame at which the indicator enters */
  entranceFrame?: number;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({
  currentStep,
  entranceFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: frame - entranceFrame,
    fps,
    config: bouncy,
    durationInFrames: 22,
  });

  const translateY = interpolate(enterProgress, [0, 1], [24, 0]);

  // Active dot pulse: gentle scale oscillation
  const pulse = 1 + Math.sin(frame * 0.12) * 0.12;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 20,
        left: "50%",
        transform: `translateX(-50%) translateY(${translateY}px)`,
        opacity: enterProgress,
        display: "flex",
        alignItems: "center",
        gap: 6,
        backgroundColor: "rgba(11, 13, 26, 0.92)",
        border: "1px solid #1E2240",
        borderRadius: 40,
        padding: "7px 16px",
        backdropFilter: "blur(8px)",
        zIndex: 100,
      }}
    >
      {STEPS.map((label, i) => {
        const isActive = i === currentStep;
        const isDone = i < currentStep;

        return (
          <React.Fragment key={label}>
            {i > 0 && (
              <div
                style={{
                  width: 16,
                  height: 1,
                  backgroundColor: isDone ? "#7B5CF5" : "#1E2240",
                  flexShrink: 0,
                }}
              />
            )}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  backgroundColor: isActive ? "#7B5CF5" : isDone ? "#00D9C0" : "#2A2D50",
                  boxShadow: isActive ? "0 0 10px rgba(123, 92, 245, 0.9)" : "none",
                  transform: `scale(${isActive ? pulse : 1})`,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: 11,
                  fontFamily: "Inter, sans-serif",
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? "#E2E8F0" : isDone ? "#00D9C0" : "#3A4060",
                  whiteSpace: "nowrap",
                }}
              >
                {label}
              </span>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};
