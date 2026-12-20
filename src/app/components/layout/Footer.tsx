import { motion } from "framer-motion";
import VisitorCounter from "../VisitorCounter";
import { useTheme } from "../../theme";

export default function Footer() {
  const { isDay } = useTheme();
  return (
    <footer
      style={{
        position: "relative",
        padding: "18px 16px 14px",
        background: isDay ? "rgba(247,245,255,0.65)" : "#050505",
        backdropFilter: isDay ? "blur(16px)" : undefined,
        borderTop: "1px solid var(--border-subtle)",
        overflow: "hidden",
        textAlign: "center",
        transition: "background-color 0.35s ease, border-color 0.35s ease",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 100,
          height: 10,
          background: isDay ? "rgba(112,85,232,0.12)" : "rgba(0,245,255,0.08)",
          filter: "blur(80px)",
          top: -40,
          left: "50%",
          transform: "translateX(-50%)",
        }}
      />

      <motion.div
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: 80, opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{
          height: 2,
          margin: "0 auto 14px",
          borderRadius: 20,
          background: isDay
            ? "linear-gradient(90deg,transparent,#7055E8,#4385F5,transparent)"
            : "linear-gradient(90deg,transparent,#00F5FF,#8B5CF6,transparent)",
          boxShadow: isDay ? "0 0 18px rgba(112,85,232,0.35)" : "0 0 25px rgba(0,245,255,0.5)",
        }}
      />

      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          margin: 0,
          fontSize: 16,
          fontWeight: 600,
          fontFamily: "Outfit,sans-serif",
          letterSpacing: "0.5px",
          backgroundImage: "var(--grad-accent)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        Designed &amp; Developed by Vinay Kumar
      </motion.h3>

      <VisitorCounter />

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{
          marginTop: 6,
          marginBottom: 0,
          color: isDay ? "#514477" : "var(--text-subtle)",
          fontSize: 11,
          fontFamily: "JetBrains Mono,monospace",
          fontWeight: isDay ? 600 : 400,
          letterSpacing: "1px",
        }}
      >
        © 2026
      </motion.p>
    </footer>
  );
}
