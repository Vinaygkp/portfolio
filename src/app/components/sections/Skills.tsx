import { useState } from "react";
import { Cpu } from "lucide-react";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import { ALL_SKILLS, SKILL_CATEGORIES, type SkillDef } from "../../data/portfolio";
import { dayTextColor } from "../../utils/themeColors";
import { useTheme } from "../../theme";

const CATEGORY_COLORS: Record<string, { dark: string; light: string }> = {
  "All": { dark: "#00F5FF", light: "#6045CF" },
  "Programming Languages": { dark: "#F89820", light: "#B45309" },
  "Frontend Development": { dark: "#61DAFB", light: "#0369A1" },
  "Backend Development": { dark: "#339933", light: "#15803D" },
  "Databases": { dark: "#4169E1", light: "#1D4ED8" },
  "AI & Machine Learning": { dark: "#EC4899", light: "#9D174D" },
  "Core Computer Science": { dark: "#8B5CF6", light: "#5136BD" },
  "Cybersecurity": { dark: "#EF4444", light: "#B91C1C" },
  "Electronics & VLSI": { dark: "#FF6600", light: "#0F766E" },
  "Tools & Technologies": { dark: "#06B6D4", light: "#4338CA" },
};

function SkillLogo({ s }: { s: SkillDef }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      style={{
        width: 32,
        height: 32,
        borderRadius: 9,
        background: s.bg,
        border: "1px solid rgba(255,255,255,0.12)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {failed ? (
        <Cpu size={17} color="#FFFFFF" />
      ) : (
        <img
          src={s.icon}
          alt={s.name}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          style={{
            width: 18,
            height: 18,
            objectFit: "contain",
            display: "block",
          }}
        />
      )}
    </div>
  );
}

function MarqueeSkillPill({ s }: { s: SkillDef }) {
  const { isDay } = useTheme();
  const [hov, setHov] = useState(false);
  const accent = dayTextColor(s.color, isDay);

  return (
    <div
      className="skill-badge"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 16px 8px 8px",
        borderRadius: 999,
        background: isDay
          ? hov ? "rgba(255,255,255,0.94)" : "rgba(255,255,255,0.8)"
          : hov ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.03)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: `1px solid ${hov ? `${accent}70` : isDay ? "#E7E1F5" : "rgba(255,255,255,0.09)"}`,
        boxShadow: hov
          ? isDay ? `0 6px 18px ${accent}20` : `0 0 14px ${accent}22`
          : isDay ? "0 2px 10px rgba(128,101,232,0.06)" : "none",
        transition: "border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease",
      }}
    >
      <SkillLogo s={s} />
      <span
        style={{
          color: isDay ? "#211B35" : "#F5F5F5",
          fontSize: 13,
          fontWeight: 600,
          fontFamily: "Outfit, sans-serif",
          whiteSpace: "nowrap",
        }}
      >
        {s.name}
      </span>
    </div>
  );
}

function CategoryPill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  const { isDay } = useTheme();
  const [hov, setHov] = useState(false);
  const entry = CATEGORY_COLORS[label] || { dark: "#00F5FF", light: "#6045CF" };
  const color = isDay ? entry.light : entry.dark;
  const highlighted = active || hov;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        height: 38,
        padding: "0 18px",
        borderRadius: 999,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        background: active
          ? isDay
            ? `linear-gradient(135deg, ${color}20, rgba(104,169,245,0.16))`
            : `linear-gradient(135deg, ${color}20, rgba(139,92,246,0.16))`
          : isDay
            ? hov ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.8)"
            : hov ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.025)",
        border: `1px solid ${
          active
            ? color
            : highlighted
              ? `${color}66`
              : isDay ? "#E7E1F5" : "rgba(255,255,255,0.12)"
        }`,
        fontSize: 12.5,
        color: active || hov ? color : isDay ? "#353047" : "rgba(255,255,255,0.75)",
        fontFamily: "Outfit, sans-serif",
        fontWeight: active || isDay ? 600 : 500,
        cursor: "pointer",
        whiteSpace: "nowrap",
        transition: "all 0.25s ease",
        boxShadow: active
          ? isDay ? `0 4px 14px ${color}24` : `0 0 18px ${color}30`
          : "none",
      }}
    >
      {label}
    </button>
  );
}

export default function Skills() {
  const [activeCat, setActiveCat] = useState<string>("All");

  const filtered =
    activeCat === "All"
      ? ALL_SKILLS
      : ALL_SKILLS.filter((s) => s.cat === activeCat);

  // Repeat short category lists enough times so each half fills wide viewports seamlessly
  const baseSequence =
    filtered.length >= 12
      ? filtered
      : Array.from({ length: Math.ceil(12 / filtered.length) }, () => filtered).flat();

  return (
    <Section id="skills">
      <div style={{ maxWidth: 1360, margin: "0 auto", padding: "0 clamp(16px, 4vw, 24px)" }}>
        <div style={{ marginBottom: -12 }}>
          <SectionHeader num="02" eyebrow="Skills" title="What I" accent="Work With" />
        </div>

        <div
          className="skills-marquee"
          style={{
            padding: "8px 0",
            marginBottom: 24,
            WebkitMaskImage: "linear-gradient(90deg, transparent, black 5%, black 95%, transparent)",
            maskImage: "linear-gradient(90deg, transparent, black 5%, black 95%, transparent)",
          }}
        >
          <div className="skills-marquee-track" key={activeCat}>
            <div className="skills-marquee-group">
              {baseSequence.map((s, i) => (
                <MarqueeSkillPill key={`skill-a-${activeCat}-${i}-${s.name}`} s={s} />
              ))}
            </div>
            <div className="skills-marquee-group" aria-hidden="true">
              {baseSequence.map((s, i) => (
                <MarqueeSkillPill key={`skill-b-${activeCat}-${i}-${s.name}`} s={s} />
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            maxWidth: 1020,
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 10,
          }}
        >
          <CategoryPill
            label="All"
            active={activeCat === "All"}
            onClick={() => setActiveCat("All")}
          />
          {SKILL_CATEGORIES.map((cat) => (
            <CategoryPill
              key={cat}
              label={cat}
              active={activeCat === cat}
              onClick={() => setActiveCat((prev) => (prev === cat ? "All" : cat))}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
