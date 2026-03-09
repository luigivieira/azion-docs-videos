import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

// ─── Tokenizer ─────────────────────────────────────────────────────────────

const KEYWORDS = new Set([
  "const", "let", "var", "function", "async", "await", "return", "new",
  "if", "else", "for", "while", "of", "in", "true", "false", "null",
  "undefined", "typeof", "addEventListener",
]);

const C = {
  keyword:  "#C792EA",  // purple
  string:   "#C3E88D",  // green
  number:   "#F78C6C",  // orange
  fnCall:   "#82AAFF",  // blue
  property: "#FFCB6B",  // yellow
  tplDelim: "#F07178",  // pink — ${ and }
  tplExpr:  "#89DDFF",  // light blue — expressions inside ${}
  comment:  "#546E7A",  // gray
  plain:    "#EEFFFF",  // near-white
  punct:    "#89DDFF",  // light blue
};

/** Returns one color string per character in `code`. */
function buildCharColors(code: string): string[] {
  const colors: string[] = [];
  let i = 0;

  while (i < code.length) {
    const ch = code[i];

    // ── Template literal ──────────────────────────────────────────────────
    if (ch === "`") {
      colors.push(C.string); // opening backtick
      i++;
      while (i < code.length && code[i] !== "`") {
        if (code[i] === "$" && code[i + 1] === "{") {
          // ${ delimiter
          colors.push(C.tplDelim, C.tplDelim);
          i += 2;
          let depth = 1;
          while (i < code.length && depth > 0) {
            if (code[i] === "{") depth++;
            if (code[i] === "}") {
              depth--;
              if (depth === 0) break;
            }
            colors.push(C.tplExpr);
            i++;
          }
          if (i < code.length && code[i] === "}") {
            colors.push(C.tplDelim);
            i++;
          }
        } else {
          colors.push(C.string);
          i++;
        }
      }
      if (i < code.length) {
        colors.push(C.string); // closing backtick
        i++;
      }
      continue;
    }

    // ── Double-quote string ───────────────────────────────────────────────
    if (ch === '"') {
      colors.push(C.string);
      i++;
      while (i < code.length && code[i] !== '"') {
        if (code[i] === "\\") { colors.push(C.string); i++; }
        if (i < code.length) { colors.push(C.string); i++; }
      }
      if (i < code.length) { colors.push(C.string); i++; }
      continue;
    }

    // ── Single-quote string ───────────────────────────────────────────────
    if (ch === "'") {
      colors.push(C.string);
      i++;
      while (i < code.length && code[i] !== "'") {
        if (code[i] === "\\") { colors.push(C.string); i++; }
        if (i < code.length) { colors.push(C.string); i++; }
      }
      if (i < code.length) { colors.push(C.string); i++; }
      continue;
    }

    // ── Line comment ──────────────────────────────────────────────────────
    if (ch === "/" && code[i + 1] === "/") {
      while (i < code.length && code[i] !== "\n") {
        colors.push(C.comment);
        i++;
      }
      continue;
    }

    // ── Number ─────────────────────────────────────────────────────────────
    if (/\d/.test(ch) && (i === 0 || !/[a-zA-Z_$]/.test(code[i - 1]))) {
      while (i < code.length && /[\d.]/.test(code[i])) {
        colors.push(C.number);
        i++;
      }
      continue;
    }

    // ── Identifier / keyword ──────────────────────────────────────────────
    if (/[a-zA-Z_$]/.test(ch)) {
      const start = i;
      while (i < code.length && /[a-zA-Z0-9_$]/.test(code[i])) i++;
      const word = code.slice(start, i);

      let color: string;
      if (KEYWORDS.has(word)) {
        color = C.keyword;
      } else {
        const prevContent = code.slice(0, start).trimEnd();
        const isProp = prevContent.endsWith(".");
        const afterWord = code.slice(i).trimStart();
        const isCall = afterWord.startsWith("(");
        color = isProp ? C.property : isCall ? C.fnCall : C.plain;
      }

      for (let k = start; k < i; k++) colors.push(color);
      continue;
    }

    // ── Whitespace & newlines ─────────────────────────────────────────────
    if (/\s/.test(ch)) {
      colors.push(C.plain);
      i++;
      continue;
    }

    // ── Punctuation / operators ───────────────────────────────────────────
    colors.push(C.punct);
    i++;
  }

  return colors;
}

// ─── Rendering helpers ─────────────────────────────────────────────────────

interface ColorSpan { text: string; color: string }

/** Groups consecutive same-colored characters into spans, splitting on \n. */
function buildLines(code: string, charColors: string[], charCount: number): ColorSpan[][] {
  const visible = code.slice(0, charCount);
  const lines: ColorSpan[][] = [[]];

  for (let i = 0; i < visible.length; i++) {
    const ch = visible[i];
    const col = charColors[i] ?? C.plain;

    if (ch === "\n") {
      lines.push([]);
      continue;
    }

    const current = lines[lines.length - 1];
    const last = current[current.length - 1];
    if (last && last.color === col) {
      last.text += ch;
    } else {
      current.push({ text: ch, color: col });
    }
  }

  return lines;
}

// ─── Component ─────────────────────────────────────────────────────────────

interface CodeEditorProps {
  code: string;
  /** Absolute frame at which typing begins */
  startFrame: number;
  charsPerSecond?: number;
  height?: number;
}

const LINE_H = 22;
const PADDING_V = 16;
const GUTTER_W = 44;

export const CodeEditor: React.FC<CodeEditorProps> = ({
  code,
  startFrame,
  charsPerSecond = 45,
  height = 380,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Pre-compute (constant, but Remotion re-renders every frame — cost is low)
  const charColors = buildCharColors(code);

  const elapsed = Math.max(0, frame - startFrame);
  const charCount = Math.min(code.length, Math.floor((elapsed / fps) * charsPerSecond));

  const lines = buildLines(code, charColors, charCount);
  const currentLineIdx = lines.length - 1;

  // Blinking cursor
  const cursorVisible = charCount < code.length && Math.floor(frame / 15) % 2 === 0;

  // Auto-scroll: keep cursor line in view with 3-line breathing room
  const visibleLines = Math.floor((height - PADDING_V * 2) / LINE_H);
  const scrollOffset = Math.max(0, (currentLineIdx - visibleLines + 3) * LINE_H);

  return (
    <div
      style={{
        position: "relative",
        backgroundColor: "#1E1E1E",
        height,
        overflow: "hidden",
        fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
        fontSize: 13,
        lineHeight: `${LINE_H}px`,
      }}
    >
      {/* Code area — no chrome, matches real Azion editor */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflow: "hidden",
          paddingTop: PADDING_V,
          paddingBottom: PADDING_V,
        }}
      >
        {/* Sliding inner content */}
        <div
          style={{
            transform: `translateY(${-scrollOffset}px)`,
            willChange: "transform",
          }}
        >
          {/* Active line highlight */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: PADDING_V + currentLineIdx * LINE_H - 2,
              height: LINE_H + 2,
              backgroundColor: "rgba(243, 101, 43, 0.05)",
              borderLeft: "2px solid rgba(243, 101, 43, 0.25)",
            }}
          />

          {lines.map((lineTokens, lineIdx) => (
            <div
              key={lineIdx}
              style={{
                display: "flex",
                height: LINE_H,
                alignItems: "center",
              }}
            >
              {/* Line number */}
              <div
                style={{
                  width: GUTTER_W,
                  textAlign: "right",
                  paddingRight: 16,
                  color: lineIdx === currentLineIdx ? "#6B6B6B" : "#3A3A3A",
                  userSelect: "none",
                  flexShrink: 0,
                  fontSize: 12,
                }}
              >
                {lineIdx + 1}
              </div>

              {/* Code tokens */}
              <div style={{ flex: 1 }}>
                {lineTokens.map((span, spanIdx) => (
                  <span key={spanIdx} style={{ color: span.color }}>
                    {span.text}
                  </span>
                ))}

                {/* Blinking cursor on current line */}
                {lineIdx === currentLineIdx && cursorVisible && (
                  <span
                    style={{
                      display: "inline-block",
                      width: 2,
                      height: 14,
                      backgroundColor: "#F3652B",
                      verticalAlign: "middle",
                      marginLeft: 1,
                      borderRadius: 1,
                    }}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
