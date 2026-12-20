import { useState } from "react";
import SectionHeader from "../common/SectionHeader";
import { ALL_SKILLS, type SkillDef } from "../../data/portfolio";
import { useTheme } from "../../theme";

function TechCard({ t }: { t: SkillDef }) {
  const { isDay } = useTheme();
  const [hov, setHov] = useState(false);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        padding: "24px 16px",
        borderRadius: 16,
        background: isDay ? "rgba(255,255,255,0.74)" : hov ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.02)",
        backdropFilter: isDay ? "blur(16px)" : undefined,
        border: `1px solid ${isDay ? (hov ? "#8065E8" : "#E7E1F5") : hov ? t.bg + "44" : "rgba(255,255,255,0.055)"}`,
        cursor: "pointer",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        transform: hov ? "translateY(-8px)" : "translateY(0px)",
        boxShadow: isDay ? (hov ? "0 14px 28px rgba(128,101,232,0.16)" : "0 4px 14px rgba(128,101,232,0.05)") : hov ? "0 12px 24px rgba(0,0,0,0.3)" : "none",
        animation: "none",
      }}
    >
      <div style={{ width: 48, height: 48, borderRadius: 12, background: t.bg, display: "flex", alignItems: "center", justifyContent: "center", transition: "transform 0.3s" }}>
        <img src={t.icon} alt={t.name} loading="lazy" decoding="async" style={{ width: "26px", height: "26px" }} />
      </div>
      <div style={{ fontSize: 12, fontWeight: 600, fontFamily: "sans-serif", color: hov ? "var(--text-primary)" : isDay ? "#29233D" : "var(--text-muted)", transition: "color 0.3s", textAlign: "center" }}>
        {t.name}
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <div style={{ maxWidth: 1300, margin: "0 auto", padding: "0 clamp(16px, 4vw, 24px)" }}>
      <SectionHeader num="06" eyebrow="Tech Stack" title="Tools I" accent="Love" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 110px), 1fr))", gap: "clamp(10px, 2vw, 16px)", marginTop: 24 }}>
        {ALL_SKILLS.map((t) => (
          <TechCard key={t.name} t={t} />
        ))}
      </div>
    </div>
  );
}
