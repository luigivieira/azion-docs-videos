import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface FormFieldProps {
  label: string;
  /** Full text that will be typed */
  fullText: string;
  /** Absolute frame at which the field receives focus */
  focusFrame: number;
  /** Absolute frame at which typing begins */
  typingStartFrame: number;
  charsPerSecond?: number;
  placeholder?: string;
  hint?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  fullText,
  focusFrame,
  typingStartFrame,
  charsPerSecond = 30,
  placeholder = "",
  hint,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isFocused = frame >= focusFrame;

  // Typing progress
  const elapsed = Math.max(0, frame - typingStartFrame);
  const charCount = Math.min(fullText.length, Math.floor((elapsed / fps) * charsPerSecond));
  const typedText = fullText.slice(0, charCount);

  // Blinking cursor while typing
  const isTyping = charCount < fullText.length && frame >= typingStartFrame;
  const cursorVisible = isTyping && Math.floor(frame / 15) % 2 === 0;

  // Border color: gray → purple on focus
  const focusProgress = interpolate(frame, [focusFrame, focusFrame + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const borderColor = isFocused
    ? `rgba(123, 92, 245, ${focusProgress})`
    : "#2A2D50";

  const glowOpacity = focusProgress * 0.15;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label
        style={{
          fontSize: 12,
          fontWeight: 500,
          color: "#8892A4",
          fontFamily: "Inter, sans-serif",
          letterSpacing: "0.02em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </label>

      <div
        style={{
          position: "relative",
          backgroundColor: "#0F1629",
          border: `1.5px solid ${borderColor}`,
          borderRadius: 8,
          padding: "10px 14px",
          boxShadow: isFocused
            ? `0 0 0 3px rgba(123, 92, 245, ${glowOpacity})`
            : "none",
        }}
      >
        {typedText ? (
          <span
            style={{
              fontSize: 14,
              fontFamily: "Inter, sans-serif",
              color: "#E2E8F0",
              fontWeight: 400,
            }}
          >
            {typedText}
            {cursorVisible && (
              <span
                style={{
                  display: "inline-block",
                  width: 2,
                  height: 14,
                  backgroundColor: "#7B5CF5",
                  verticalAlign: "middle",
                  marginLeft: 1,
                  borderRadius: 1,
                }}
              />
            )}
          </span>
        ) : (
          <span
            style={{
              fontSize: 14,
              fontFamily: "Inter, sans-serif",
              color: "#2A3050",
            }}
          >
            {isFocused ? (
              cursorVisible ? (
                <span
                  style={{
                    display: "inline-block",
                    width: 2,
                    height: 14,
                    backgroundColor: "#7B5CF5",
                    verticalAlign: "middle",
                    borderRadius: 1,
                  }}
                />
              ) : null
            ) : (
              placeholder
            )}
          </span>
        )}
      </div>

      {hint && (
        <p
          style={{
            fontSize: 11,
            color: "#4A5568",
            fontFamily: "Inter, sans-serif",
            margin: 0,
          }}
        >
          {hint}
        </p>
      )}
    </div>
  );
};
