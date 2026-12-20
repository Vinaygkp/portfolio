import { useEffect, useRef, useState } from "react";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import { EXPERIENCE, type ExperienceItem } from "../../data/portfolio";
import { dayTextColor } from "../../utils/themeColors";
import { useTheme } from "../../theme";

function ExpCard({ e, i }: { e: ExperienceItem; i: number }) {
  const { isDay } = useTheme();
  const [hov, setHov] = useState(false);
  const isLeft = i % 2 === 0;
  const accent = dayTextColor(e.color, isDay);

  return (
    <div className="tl-item-row" style={{ display: "flex", alignItems: "flex-start", gap: 0, position: "relative" }}>
      <div
        className={isLeft ? "tl-card-left" : "tl-card-right"}
        style={{
          flex: 1,
          marginRight: isLeft ? 32 : 0,
          marginLeft: isLeft ? 0 : 32,
          order: isLeft ? 0 : 2,
          animation: `${isLeft ? "slide-in-left" : "slide-in-right"} 0.6s ${i * 0.15}s ease both`,
          opacity: 0,
        }}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
      >
        <div
          style={{
            padding: "clamp(18px, 4vw, 24px) clamp(16px, 4vw, 28px)",
            borderRadius: 18,
            background: isDay ? "rgba(255,255,255,0.84)" : hov ? `${accent}06` : "rgba(255,255,255,0.02)",
            backdropFilter: isDay ? "blur(20px)" : undefined,
            border: `1px solid ${isDay ? (hov ? accent : "#E7E1F5") : hov ? accent + "25" : "rgba(255,255,255,0.055)"}`,
            cursor: "pointer",
            transition: "all 0.35s ease",
            boxShadow: isDay
              ? hov ? `0 16px 36px ${accent}22` : "0 8px 26px rgba(128,101,232,0.08)"
              : hov ? `0 16px 48px ${accent}10` : "none",
            transform: hov ? "translateY(-4px)" : "translateY(0)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
            <span style={{ display: "inline-flex", alignItems: "center", padding: "4px 12px", background: `${accent}14`, border: `1px solid ${accent}35`, borderRadius: 100, color: accent, fontSize: 10, fontFamily: "JetBrains Mono,monospace", letterSpacing: "0.5px", fontWeight: isDay ? 600 : 400 }}>{e.period}</span>
            <span style={{ display: "inline-flex", alignItems: "center", padding: "4px 10px", background: isDay ? "#F0EEFF" : "rgba(255,255,255,0.05)", border: "1px solid var(--border-subtle)", borderRadius: 100, color: isDay ? "#514477" : "rgba(255,255,255,0.65)", fontSize: 10, fontFamily: "JetBrains Mono,monospace", fontWeight: isDay ? 600 : 500 }}>{e.type}</span>
          </div>
          <h3 style={{ fontSize: 20, fontWeight: 800, color: "var(--text-primary)", fontFamily: "Outfit,sans-serif", marginBottom: 4, letterSpacing: "-0.5px" }}>{e.role}</h3>
          <div style={{ color: accent, fontSize: 13, fontFamily: "Outfit,sans-serif", marginBottom: 14, opacity: isDay ? 1 : 0.8, fontWeight: isDay ? 600 : 500 }}>@ {e.company}</div>
          <p style={{ color: "var(--text-muted)", fontSize: 13, lineHeight: 1.8, fontFamily: "Inter,sans-serif", marginBottom: 18 }}>{e.desc}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {e.tags.map((t) => (
              <span key={t} style={{ padding: "2px 10px", background: `${accent}14`, border: `1px solid ${accent}32`, borderRadius: 100, fontSize: 10, color: accent, fontFamily: "JetBrains Mono,monospace", fontWeight: isDay ? 600 : 400 }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="tl-dot-wrapper" style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 48, flexShrink: 0, order: 1, zIndex: 1 }}>
        <div style={{ width: 16, height: 16, borderRadius: "50%", background: accent, border: `3px solid var(--bg-main)`, boxShadow: isDay ? `0 0 0 2px ${accent}35, 0 0 14px ${accent}50` : `0 0 0 2px ${accent}40, 0 0 20px ${accent}55`, flexShrink: 0, transition: "all 0.3s", marginTop: 28 }}>
          <div style={{ position: "absolute", width: 16, height: 16, borderRadius: "50%", background: accent, animation: "pulse-ring 2s ease-out infinite" }} />
        </div>
      </div>

      <div className="tl-spacer" style={{ flex: 1, order: isLeft ? 2 : 0 }} />
    </div>
  );
}

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver((e) => { if (e[0].isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <Section id="experience">
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 clamp(16px, 4vw, 24px)" }}>
        <SectionHeader num="04" eyebrow="Experience" title="My" accent="Journey" />
        <div ref={sectionRef} style={{ position: "relative" }}>
          <div className="tl-line-wrapper" style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: "var(--timeline-line-bg)", transform: "translateX(-50%)" }} />
          {visible && <div className="tl-line-wrapper" style={{ position: "absolute", left: "50%", top: 0, width: 1, background: "var(--timeline-line-grad)", transform: "translateX(-50%)", height: "100%", animation: "fade-up 2s ease forwards", transformOrigin: "top" }} />}
          <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            {EXPERIENCE.map((e, i) => visible && <ExpCard key={i} e={e} i={i} />)}
          </div>
        </div>
      </div>
    </Section>
  );
}
