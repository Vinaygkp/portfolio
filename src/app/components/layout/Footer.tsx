import { motion } from "framer-motion";
import VisitorCounter from "../VisitorCounter";
import LiveClock from "../common/LiveClock";
import { useTheme } from "../../theme";

export default function Footer() {
  const { isDay } = useTheme();
  return (
    <footer
      style={{
        position: "relative",
        padding: "16px clamp(14px, 3vw, 28px)",
        background: isDay ? "rgba(247,245,255,0.7)" : "#050505",
        backdropFilter: isDay ? "blur(16px)" : undefined,
        borderTop: "1px solid var(--border-subtle)",
        overflow: "hidden",
        transition: "background-color 0.35s ease, border-color 0.35s ease",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 160,
          height: 12,
          background: isDay ? "rgba(112,85,232,0.12)" : "rgba(0,245,255,0.08)",
          filter: "blur(80px)",
          top: -30,
          left: "50%",
          transform: "translateX(-50%)",
          pointerEvents: "none",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="footer-single-row"
        style={{
          maxWidth: 1380,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "10px 14px",
        }}
      >
        <span
          style={{
            fontSize: 13.5,
            fontWeight: 600,
            fontFamily: "Outfit,sans-serif",
            letterSpacing: "0.3px",
            whiteSpace: "nowrap",
            backgroundImage: "var(--grad-accent)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Designed &amp; Developed by Vinay Kumar
        </span>

        <VisitorCounter />

        <LiveClock />

        <span
          style={{
            color: isDay ? "#514477" : "rgba(255,255,255,0.45)",
            fontSize: 11,
            fontFamily: "JetBrains Mono,monospace",
            fontWeight: isDay ? 600 : 400,
            letterSpacing: "0.8px",
            whiteSpace: "nowrap",
          }}
        >
          © 2026
        </span>
      </motion.div>
    </footer>
  );
}
