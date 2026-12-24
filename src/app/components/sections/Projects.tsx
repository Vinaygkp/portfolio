import { useCallback, useRef, useState, type ReactElement } from "react";
import { ExternalLink, Github } from "lucide-react";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import { PROJECTS, type ProjectItem } from "../../data/portfolio";
import { dayTextColor } from "../../utils/themeColors";
import { useTheme } from "../../theme";

function ProjectCard({ p }: { p: ProjectItem }) {
  const { isDay } = useTheme();
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hov, setHov] = useState(false);
  const accent = dayTextColor(p.color, isDay);

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setTilt({
      x: ((e.clientY - r.top - r.height / 2) / (r.height / 2)) * -5,
      y: ((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 5,
    });
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => {
        setHov(false);
        setTilt({ x: 0, y: 0 });
      }}
      onClick={() => {
        if (p.liveUrl && p.liveUrl !== "#") {
          window.open(p.liveUrl, "_blank", "noopener,noreferrer");
        }
      }}
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        borderRadius: 24,
        overflow: "hidden",
        background: isDay ? "rgba(255,255,255,0.74)" : "rgba(255,255,255,0.02)",
        backdropFilter: "blur(20px)",
        border: `1px solid ${hov ? accent : isDay ? "#E7E1F5" : "rgba(255,255,255,0.08)"}`,
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${hov ? 1.03 : 1})`,
        boxShadow: isDay
          ? hov ? `0 18px 40px ${accent}24` : "0 8px 26px rgba(128,101,232,0.07)"
          : hov ? `0 20px 40px ${accent}20, 0 0 10px ${accent}10` : "0 10px 30px rgba(0,0,0,0.3)",
        transition: "all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)",
        cursor: p.liveUrl && p.liveUrl !== "#" ? "pointer" : "default",
        position: "relative",
      }}
    >
      <div style={{ position: "relative", height: "clamp(190px, 24vw, 230px)", width: "100%", overflow: "hidden", flexShrink: 0 }}>
        {p.video ? (
          <video
            src={p.video}
            autoPlay
            loop
            muted
            playsInline
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center center",
              filter: hov ? "brightness(1)" : "brightness(0.9)",
              transform: hov ? "scale(1.02)" : "scale(1)",
              transition: "all 0.5s ease",
            }}
          />
        ) : (
          <img
            src={p.img}
            alt={p.title}
            loading="lazy"
            decoding="async"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top center",
              filter: hov ? "brightness(1)" : "brightness(0.9)",
              transform: hov ? "scale(1.05)" : "scale(1)",
              transition: "all 0.5s ease",
            }}
          />
        )}

        <div
          style={{
            position: "absolute",
            inset: 0,
            background: isDay
              ? "linear-gradient(to top, rgba(23,21,43,0.22) 0%, transparent 55%)"
              : "linear-gradient(to top, rgba(10,10,10,0.7) 0%, transparent 60%)",
            pointerEvents: "none",
          }}
        />
      </div>

      <div
        className="project-card-actions"
        style={{
          position: "absolute",
          top: 16,
          right: 16,
          display: "flex",
          gap: 10,
          opacity: hov ? 1 : 0,
          transform: hov ? "translateY(0)" : "translateY(-10px)",
          transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
          zIndex: 10,
        }}
      >
        {[
          { icon: <ExternalLink size={18} />, link: p.liveUrl, label: `${p.title} Live Demo` },
          { icon: <Github size={18} />, link: p.githubUrl, label: `${p.title} GitHub Repository` },
        ]
          .filter((item): item is { icon: ReactElement; link: string; label: string } => Boolean(item.link && item.link !== "#"))
          .map((item, i) => (
            <a
              key={i}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                background: isDay ? "rgba(255,255,255,0.9)" : "rgba(0,0,0,0.4)",
                backdropFilter: "blur(8px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: `1px solid ${hov ? accent : isDay ? "#E3E5EF" : "rgba(255,255,255,0.1)"}`,
                color: hov ? accent : isDay ? "#17152B" : "#fff",
                transition: "all 0.3s ease",
                cursor: "pointer",
              }}
            >
              {item.icon}
            </a>
          ))}
      </div>

      <div style={{ padding: "clamp(20px, 4vw, 28px)", display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
        <div>
          {(p.featured || p.statusLabel) && (
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
              {p.featured && (
                <span style={{ padding: "2px 9px", borderRadius: 999, fontSize: 10, fontFamily: "JetBrains Mono,monospace", fontWeight: 600, background: `${accent}18`, border: `1px solid ${accent}40`, color: accent }}>
                  Featured
                </span>
              )}
              {p.statusLabel && !p.liveUrl && !p.githubUrl && (
                <span style={{ padding: "2px 9px", borderRadius: 999, fontSize: 10, fontFamily: "JetBrains Mono,monospace", fontWeight: isDay ? 600 : 500, background: isDay ? "#EAE6FA" : "rgba(255,255,255,0.05)", border: "1px solid var(--border-subtle)", color: isDay ? "#353047" : "var(--text-subtle)" }}>
                  {p.statusLabel}
                </span>
              )}
            </div>
          )}
          <h3 style={{ fontSize: 22, fontWeight: 700, color: "var(--text-primary)", fontFamily: "Outfit,sans-serif", marginBottom: 12 }}>
            {p.title}
          </h3>
          <p style={{ fontSize: 14, color: "var(--text-muted)", lineHeight: 1.6, marginBottom: 20 }}>
            {p.desc}
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {p.tech.map((t) => (
            <span key={t} style={{ padding: "4px 12px", background: `${accent}14`, border: `1px solid ${accent}38`, borderRadius: 8, fontSize: 11, color: accent, fontFamily: "JetBrains Mono,monospace", fontWeight: isDay ? 600 : 500 }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeader num="03" eyebrow="Projects" title="Selected" accent="Work" />
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "0 clamp(16px, 4vw, 24px)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
          gap: "clamp(20px, 3vw, 32px)",
          alignItems: "stretch",
        }}
      >
        {PROJECTS.map((p) => (
          <ProjectCard key={p.title} p={p} />
        ))}
      </div>
    </Section>
  );
}
