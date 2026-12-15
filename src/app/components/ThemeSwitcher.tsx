import { useState } from "react";
import { Sun, MoonStar } from "lucide-react";
import { useTheme } from "../theme";

export default function ThemeSwitcher() {
  const { isDay, toggleTheme } = useTheme();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const showTooltip = hovered || focused;

  return (
    <div style={{ position: "relative", display: "inline-flex", alignItems: "center" }}>
      <button
        type="button"
        role="switch"
        aria-checked={isDay}
        aria-label={isDay ? "Switch to Night Mode" : "Switch to Day Mode"}
        onClick={toggleTheme}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="theme-switcher-btn"
        style={{
          position: "relative",
          width: 64,
          height: 34,
          padding: 3,
          borderRadius: 999,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
          background: isDay
            ? "rgba(255, 255, 255, 0.72)"
            : "rgba(255, 255, 255, 0.05)",
          border: `1px solid ${
            isDay
              ? hovered
                ? "#8065E8"
                : "#E7E1F5"
              : hovered
              ? "rgba(0, 245, 255, 0.45)"
              : "rgba(255, 255, 255, 0.14)"
          }`,
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          boxShadow: isDay
            ? hovered
              ? "0 6px 20px rgba(128, 101, 232, 0.22)"
              : "0 2px 12px rgba(40, 36, 61, 0.06)"
            : hovered
            ? "0 0 22px rgba(0, 245, 255, 0.22)"
            : "0 2px 10px rgba(0, 0, 0, 0.35)",
          transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
          outline: focused
            ? `2px solid ${isDay ? "#8065E8" : "#00F5FF"}`
            : "none",
          outlineOffset: 2,
          flexShrink: 0,
        }}
      >
        {/* Sliding active indicator */}
        <span
          aria-hidden="true"
          className="theme-switcher-thumb"
          style={{
            position: "absolute",
            top: 3,
            left: 3,
            width: 26,
            height: 26,
            borderRadius: "50%",
            transform: isDay ? "translateX(0px)" : "translateX(30px)",
            background: isDay
              ? "linear-gradient(135deg, #8065E8, #68A9F5)"
              : "linear-gradient(135deg, rgba(0, 245, 255, 0.22), rgba(139, 92, 246, 0.3))",
            border: isDay
              ? "1px solid rgba(128, 101, 232, 0.4)"
              : "1px solid rgba(0, 245, 255, 0.45)",
            boxShadow: isDay
              ? "0 2px 12px rgba(128, 101, 232, 0.35)"
              : "0 0 14px rgba(0, 245, 255, 0.35)",
            transition: "transform 0.38s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.35s ease, box-shadow 0.35s ease",
            pointerEvents: "none",
          }}
        />

        {/* Sun icon (Day) */}
        <span
          aria-hidden="true"
          style={{
            position: "relative",
            zIndex: 1,
            width: 26,
            height: 26,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: isDay ? "#FFFFFF" : "rgba(255, 255, 255, 0.38)",
            transform: isDay ? "rotate(0deg) scale(1)" : "rotate(-45deg) scale(0.85)",
            transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s ease",
          }}
        >
          <Sun size={14} strokeWidth={2.2} />
        </span>

        {/* Moon & Stars icon (Night) */}
        <span
          aria-hidden="true"
          style={{
            position: "relative",
            zIndex: 1,
            width: 26,
            height: 26,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: !isDay ? "#00F5FF" : "#706B85",
            transform: !isDay ? "rotate(0deg) scale(1)" : "rotate(35deg) scale(0.85)",
            transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s ease",
            filter: !isDay ? "drop-shadow(0 0 6px rgba(0, 245, 255, 0.65))" : "none",
          }}
        >
          <MoonStar size={14} strokeWidth={2.2} />
        </span>
      </button>

      {/* Tooltip */}
      <div
        role="tooltip"
        style={{
          position: "absolute",
          top: "calc(100% + 10px)",
          left: "50%",
          transform: showTooltip
            ? "translateX(-50%) translateY(0)"
            : "translateX(-50%) translateY(-4px)",
          opacity: showTooltip ? 1 : 0,
          pointerEvents: "none",
          padding: "5px 10px",
          borderRadius: 8,
          fontSize: 11,
          fontFamily: "JetBrains Mono, monospace",
          fontWeight: 600,
          whiteSpace: "nowrap",
          background: isDay ? "#28243D" : "rgba(15, 15, 20, 0.95)",
          color: "#FFFFFF",
          border: isDay
            ? "1px solid rgba(128, 101, 232, 0.25)"
            : "1px solid rgba(0, 245, 255, 0.25)",
          boxShadow: isDay
            ? "0 6px 18px rgba(40, 36, 61, 0.16)"
            : "0 6px 20px rgba(0, 0, 0, 0.5)",
          transition: "opacity 0.2s ease, transform 0.2s ease",
          zIndex: 1100,
        }}
      >
        {isDay ? "Day Mode" : "Night Mode"}
      </div>
    </div>
  );
}
