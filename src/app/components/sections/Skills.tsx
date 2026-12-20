import { useState } from "react";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import { ALL_SKILLS, SKILL_CATEGORIES, type SkillDef } from "../../data/portfolio";
import { useTheme } from "../../theme";

const ROW1 = ALL_SKILLS.slice(0, 19);
const ROW2 = ALL_SKILLS.slice(19);

function SkillPill({ s }: { s: SkillDef }) {
  const { isDay } = useTheme();
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 20px 10px 10px",
        borderRadius: 100,
        background: isDay ? "rgba(255,255,255,0.76)" : hov ? `${s.color}15` : "rgba(255,255,255,0.03)",
        backdropFilter: isDay ? "blur(16px)" : undefined,
        border: `1px solid ${isDay ? (hov ? s.color : "#E7E1F5") : hov ? s.color + "40" : "rgba(255,255,255,0.07)"}`,
        cursor: "pointer",
        transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        flexShrink: 0,
        boxShadow: isDay ? (hov ? `0 8px 24px ${s.color}24` : "0 2px 12px rgba(128,101,232,0.06)") : hov ? `0 8px 24px ${s.color}20` : "none",
        transform: hov ? "scale(1.05)" : "scale(1)",
      }}
    >
      <div style={{ width: 36, height: 36, borderRadius: 10, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", transition: "transform 0.3s ease" }}>
        <img src={s.icon} alt={s.name} loading="lazy" decoding="async" style={{ width: 20, height: 20, objectFit: "contain" }} />
      </div>
      <div>
        <div style={{ color: isDay ? "#211B35" : hov ? "#fff" : "rgba(255,255,255,0.85)", fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", transition: "color 0.3s" }}>{s.name}</div>
        <div style={{ color: isDay ? "#514477" : "var(--text-subtle)", fontSize: 10, fontWeight: isDay ? 500 : 400 }}>{s.cat}</div>
      </div>
    </div>
  );
}

function MarqueeRow({ skills, direction }: { skills: SkillDef[]; direction: "left" | "right" }) {
  const [paused, setPaused] = useState(false);
  const doubled = [...skills, ...skills];
  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{
        overflow: "hidden",
        position: "relative",
        padding: "8px 0",
        WebkitMaskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
        maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div style={{ display: "flex", gap: 12, width: "max-content", animation: direction === "left" ? "marquee-left 30s linear infinite" : "marquee-right 30s linear infinite", animationPlayState: paused ? "paused" : "running" }}>
        {doubled.map((s, i) => (
          <SkillPill key={`${s.name}-${i}`} s={s} />
        ))}
      </div>
    </div>
  );
}

function CategoryFilter({ cat, active, onClick }: { cat: string; active: boolean; onClick: () => void }) {
  const { isDay } = useTheme();
  const [hov, setHov] = useState(false);
  const colors: Record<string, string> = {
    "Frontend": isDay ? "#0369A1" : "#61DAFB",
    "Backend & APIs": isDay ? "#15803D" : "#339933",
    "Programming Languages": isDay ? "#B45309" : "#F89820",
    "Databases": isDay ? "#1D4ED8" : "#4169E1",
    "AI / ML": isDay ? "#9D174D" : "#EC4899",
    "Core Computer Science": isDay ? "#5136BD" : "#8B5CF6",
    "Cybersecurity": isDay ? "#B91C1C" : "#EF4444",
    "Tools & Engineering": isDay ? "#0F766E" : "#FF6600",
  };
  const color = colors[cat] || "var(--text-primary)";
  const highlighted = hov || active;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: "8px 20px",
        borderRadius: 100,
        background: isDay ? (highlighted ? `${color}18` : "rgba(255,255,255,0.82)") : highlighted ? `${color}18` : "rgba(255,255,255,0.03)",
        border: `1px solid ${highlighted ? color + "65" : "var(--border-subtle)"}`,
        fontSize: 12,
        color: highlighted ? color : isDay ? "#353047" : "var(--text-muted)",
        fontFamily: "Outfit, sans-serif",
        fontWeight: isDay || active ? 600 : 400,
        cursor: "pointer",
        transition: "all 0.3s ease",
        boxShadow: highlighted ? `0 4px 15px ${color}25` : isDay ? "0 2px 8px rgba(128,101,232,0.06)" : "none",
      }}
    >
      {cat}
    </button>
  );
}

export default function Skills() {
  const [activeCat, setActiveCat] = useState<string | null>(null);
  const filteredSkills = activeCat ? ALL_SKILLS.filter((s) => s.cat === activeCat) : null;

  return (
    <Section id="skills">
      <SectionHeader num="02" eyebrow="Skills" title="What I" accent="Work With" />
      <div style={{ padding: "20px 0" }}>
        {filteredSkills ? (
          <div style={{ maxWidth: 1160, margin: "0 auto", padding: "8px clamp(16px, 4vw, 24px)", display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            {filteredSkills.map((s) => (
              <SkillPill key={s.name} s={s} />
            ))}
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <MarqueeRow skills={ROW1} direction="left" />
            <MarqueeRow skills={ROW2} direction="right" />
          </div>
        )}
      </div>
      <div style={{ maxWidth: 1160, margin: "20px auto 0", padding: "0 clamp(16px, 4vw, 24px)", display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
        {SKILL_CATEGORIES.map((cat) => (
          <CategoryFilter
            key={cat}
            cat={cat}
            active={activeCat === cat}
            onClick={() => setActiveCat((prev) => (prev === cat ? null : cat))}
          />
        ))}
      </div>
    </Section>
  );
}
