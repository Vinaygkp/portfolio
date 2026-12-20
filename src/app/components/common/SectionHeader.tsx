import { useTheme } from "../../theme";

export default function SectionHeader({ num, eyebrow, title, accent }: { num: string; eyebrow: string; title: string; accent: string }) {
  const { isDay } = useTheme();
  return (
    <div style={{ textAlign: "center", marginBottom: "clamp(36px, 6vw, 72px)" }}>
      <div
        style={{
          color: isDay ? "#514477" : "rgba(0,245,255,0.6)",
          fontSize: 11,
          letterSpacing: "6px",
          textTransform: "uppercase",
          fontFamily: "JetBrains Mono,monospace",
          fontWeight: isDay ? 600 : 400,
          marginBottom: 14,
        }}
      >
        {num} / {eyebrow}
      </div>
      <h2
        style={{
          fontSize: "clamp(30px,5vw,54px)",
          fontWeight: 800,
          color: "var(--text-primary)",
          fontFamily: "Outfit,sans-serif",
          letterSpacing: "-1.5px",
          margin: 0,
        }}
      >
        {title}{" "}
        <span
          style={{
            backgroundImage: "var(--grad-accent)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {accent}
        </span>
      </h2>
    </div>
  );
}
